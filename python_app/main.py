import asyncio
import os
from pathlib import Path
from typing import Optional
import httpx
from dotenv import load_dotenv
from google import genai
from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse, JSONResponse
from fastapi.templating import Jinja2Templates
from starlette.middleware.sessions import SessionMiddleware

from database import get_db, init_db
from data import (
    SUPPORTED_LANGUAGES,
    COURSE_CATEGORIES,
    COURSES,
    DEMO_NEWS,
    EVENTS,
    PROJECTS,
    OPPORTUNITIES,
)

load_dotenv(dotenv_path=Path(__file__).parent / ".env", override=True)
init_db()

app = FastAPI(title="Career Pilot — Python Edition")
app.add_middleware(SessionMiddleware, secret_key=os.getenv("SESSION_SECRET", "career-pilot-secret-key"))

templates = Jinja2Templates(directory=str(Path(__file__).parent / "templates"))


def get_current_user(request: Request):
    email = request.session.get("user_email")
    if not email:
        return None
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    conn.close()
    return dict(user) if user else None


@app.get("/", response_class=HTMLResponse)
def landing(request: Request):
    user = get_current_user(request)
    return templates.TemplateResponse("landing.html", {"request": request, "user": user})


@app.get("/auth", response_class=HTMLResponse)
def auth_page(request: Request):
    return templates.TemplateResponse(
        "auth.html",
        {"request": request, "languages": SUPPORTED_LANGUAGES, "error": None, "user": get_current_user(request)},
    )


@app.post("/auth/register")
def register(
    request: Request,
    full_name: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    degree: str = Form("B.Tech"),
    branch: str = Form("Computer Science"),
    year: str = Form("2nd Year"),
    primary_language: str = Form("Telugu"),
    secondary_language: str = Form("English"),
):
    if primary_language == secondary_language:
        return templates.TemplateResponse(
            "auth.html",
            {"request": request, "languages": SUPPORTED_LANGUAGES, "error": "Please choose two different learning languages.", "user": None},
        )
    conn = get_db()
    try:
        conn.execute(
            """INSERT INTO users (full_name, email, password, degree, branch, year, primary_language, secondary_language, streak_days, xp)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 50)""",
            (full_name, email, password, degree, branch, year, primary_language, secondary_language),
        )
        conn.commit()
    except Exception:
        conn.close()
        return templates.TemplateResponse(
            "auth.html",
            {"request": request, "languages": SUPPORTED_LANGUAGES, "error": "Email already registered. Please sign in.", "user": None},
        )
    conn.close()
    request.session["user_email"] = email
    return RedirectResponse("/dashboard", status_code=303)


@app.post("/auth/login")
def login(request: Request, email: str = Form(...), password: str = Form(...)):
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE email = ? AND password = ?", (email, password)).fetchone()
    conn.close()
    if not user:
        return templates.TemplateResponse(
            "auth.html",
            {"request": request, "languages": SUPPORTED_LANGUAGES, "error": "Invalid email or password.", "user": None},
        )
    request.session["user_email"] = email
    return RedirectResponse("/dashboard", status_code=303)


@app.get("/auth/demo")
def demo_login(request: Request):
    request.session["user_email"] = "demo@careerpilot.edu"
    return RedirectResponse("/dashboard", status_code=303)


@app.get("/logout")
def logout(request: Request):
    request.session.clear()
    return RedirectResponse("/", status_code=303)


@app.get("/dashboard", response_class=HTMLResponse)
def dashboard(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    rows = conn.execute("SELECT * FROM course_progress WHERE user_email = ?", (user["email"],)).fetchall()
    subs = conn.execute("SELECT COUNT(*) FROM submissions WHERE user_email = ?", (user["email"],)).fetchone()[0]
    conn.close()
    progress_map = {r["course_id"]: dict(r) for r in rows}
    continue_courses = [c for c in COURSES if c["id"] in progress_map]
    recommended = [c for c in COURSES if c["id"] not in progress_map][:3]
    return templates.TemplateResponse(
        "dashboard.html",
        {
            "request": request,
            "user": user,
            "continue_courses": continue_courses,
            "recommended": recommended,
            "progress_map": progress_map,
            "submissions_count": subs,
            "events": EVENTS[:3],
            "news": DEMO_NEWS[:3],
            "languages": SUPPORTED_LANGUAGES,
        },
    )


@app.post("/languages/update")
def update_languages(request: Request, primary_language: str = Form(...), secondary_language: str = Form(...)):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    conn.execute(
        "UPDATE users SET primary_language = ?, secondary_language = ? WHERE email = ?",
        (primary_language, secondary_language, user["email"]),
    )
    conn.commit()
    conn.close()
    return RedirectResponse("/dashboard", status_code=303)


@app.get("/courses", response_class=HTMLResponse)
def courses_list(request: Request, category: str = "All", q: str = ""):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    filtered = [
        c for c in COURSES
        if (category == "All" or c["category"] == category)
        and (q.lower() in c["title"].lower() or q.lower() in c["description"].lower())
    ]
    return templates.TemplateResponse(
        "courses.html",
        {"request": request, "user": user, "courses": filtered, "categories": COURSE_CATEGORIES, "selected_category": category, "q": q},
    )


@app.get("/courses/{course_id}", response_class=HTMLResponse)
def course_detail(request: Request, course_id: str, lang: str = "All"):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    course = next((c for c in COURSES if c["id"] == course_id), None)
    if not course:
        return RedirectResponse("/courses", status_code=303)

    allowed = [user["primary_language"], user["secondary_language"], "English"]
    channels = [
        ch for ch in course["youtube_channels"]
        if (lang != "All" and ch["language"] == lang) or (lang == "All" and ch["language"] in allowed)
    ] or course["youtube_channels"]

    conn = get_db()
    prog = conn.execute("SELECT * FROM course_progress WHERE user_email = ? AND course_id = ?", (user["email"], course_id)).fetchone()
    conn.close()
    completed = prog["completed_lessons"].split(",") if prog and prog["completed_lessons"] else []

    return templates.TemplateResponse(
        "course_detail.html",
        {
            "request": request,
            "user": user,
            "course": course,
            "channels": channels,
            "active_lang": lang,
            "completed_lessons": completed,
        },
    )


@app.post("/courses/{course_id}/complete")
def complete_lesson(request: Request, course_id: str, lesson: str = Form(...)):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    prog = conn.execute("SELECT * FROM course_progress WHERE user_email = ? AND course_id = ?", (user["email"], course_id)).fetchone()
    if prog:
        lessons = [x for x in prog["completed_lessons"].split(",") if x]
        if lesson not in lessons:
            lessons.append(lesson)
            new_pct = min(100, prog["progress"] + 15)
            conn.execute(
                "UPDATE course_progress SET completed_lessons = ?, progress = ?, last_lesson = ? WHERE id = ?",
                (",".join(lessons), new_pct, lesson, prog["id"]),
            )
    else:
        conn.execute(
            "INSERT INTO course_progress (user_email, course_id, completed_lessons, progress, last_lesson) VALUES (?, ?, ?, ?, ?)",
            (user["email"], course_id, lesson, 20, lesson),
        )
    conn.execute("UPDATE users SET xp = xp + 25 WHERE email = ?", (user["email"],))
    conn.commit()
    conn.close()
    return RedirectResponse(f"/courses/{course_id}", status_code=303)


@app.post("/api/evaluate")
async def evaluate_assignment(request: Request):
    user = get_current_user(request)
    data = await request.json()
    course_id = data.get("course_id", "python")
    assignment_id = data.get("assignment_id", "a1")
    atype = data.get("type", "mcq")

    if atype == "mcq":
        is_correct = int(data.get("selected", -1)) == int(data.get("correct_index", 0))
        score = 100 if is_correct else 40
        feedback = "Correct! Great job." if is_correct else "Good try! Review the hint and retry anytime."
    else:
        answer = data.get("answer", "").strip()
        words = len(answer.split())
        score = min(100, max(55, 50 + words * 3))
        feedback = "Great explanation! Clear and practical." if score >= 75 else "Good start! Try adding a concrete example."

    if user:
        conn = get_db()
        conn.execute(
            "INSERT INTO submissions (user_email, course_id, assignment_id, score, feedback) VALUES (?, ?, ?, ?, ?)",
            (user["email"], course_id, assignment_id, score, feedback),
        )
        conn.execute("UPDATE users SET xp = xp + 40 WHERE email = ?", (user["email"],))
        conn.commit()
        conn.close()
    return JSONResponse({"score": score, "feedback": feedback})


@app.get("/notes", response_class=HTMLResponse)
def notes_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    personal = conn.execute("SELECT * FROM personal_notes WHERE user_email = ? ORDER BY id DESC", (user["email"],)).fetchall()
    conn.close()
    course_notes = []
    for c in COURSES:
        for n in c["notes"]:
            course_notes.append({**n, "course_title": c["title"]})
    return templates.TemplateResponse(
        "notes.html",
        {"request": request, "user": user, "personal_notes": personal, "course_notes": course_notes},
    )


@app.post("/notes/add")
def add_note(request: Request, title: str = Form(...), content: str = Form(...)):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    conn.execute("INSERT INTO personal_notes (user_email, title, content) VALUES (?, ?, ?)", (user["email"], title, content))
    conn.commit()
    conn.close()
    return RedirectResponse("/notes", status_code=303)


@app.get("/analytics", response_class=HTMLResponse)
def analytics_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    rows = conn.execute("SELECT * FROM course_progress WHERE user_email = ?", (user["email"],)).fetchall()
    subs = conn.execute("SELECT score FROM submissions WHERE user_email = ?", (user["email"],)).fetchall()
    conn.close()
    avg_score = round(sum(s["score"] for s in subs) / len(subs)) if subs else 84
    labels = [next((c["title"] for c in COURSES if c["id"] == r["course_id"]), r["course_id"]) for r in rows]
    values = [r["progress"] for r in rows]
    return templates.TemplateResponse(
        "analytics.html",
        {"request": request, "user": user, "enrolled_count": len(rows), "subs_count": len(subs), "avg_score": avg_score, "labels": labels, "values": values},
    )


@app.get("/timetable", response_class=HTMLResponse)
def timetable_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    schedule = [
        ("05:30 AM", "Morning routine & hydration", "Rest"),
        ("06:00 AM", "Python practice (45 mins)", "Study"),
        ("08:30 AM", "College classes", "College"),
        ("05:00 PM", "Rest & personal time", "Rest"),
        ("06:15 PM", "Machine Learning lesson (45 mins)", "Study"),
        ("07:00 PM", "Short break & walk", "Rest"),
        ("07:20 PM", "Practical assignment (30 mins)", "Study"),
        ("08:30 PM", "Dinner & relaxation", "Rest"),
    ]
    return templates.TemplateResponse("timetable.html", {"request": request, "user": user, "schedule": schedule})


@app.get("/assistant", response_class=HTMLResponse)
def assistant_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    return templates.TemplateResponse("assistant.html", {"request": request, "user": user})


@app.post("/api/ai/chat")
async def ai_chat(request: Request):
    data = await request.json()
    msg = (data.get("message") or "").strip()
    lang = data.get("language", "English")

    if not msg:
        return JSONResponse({"error": "Please enter a question."}, status_code=400)

    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or "your-gemini-api-key" in api_key:
        return JSONResponse(
            {"error": "GEMINI_API_KEY is missing or still set to the placeholder in python_app/.env."},
            status_code=400,
        )

    prompt = (
        f"You are Career Pilot AI, a friendly educational assistant for Diploma and B.Tech students. "
        f"Explain clearly in {lang} while keeping technical terms simple and accurate.\n\n"
        f"Student question: {msg}"
    )

    client = genai.Client(api_key=api_key)
    max_retries = 2
    last_error = None

    for attempt in range(max_retries + 1):
        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt,
            )
            reply = getattr(response, "text", None)
            if not reply:
                return JSONResponse({"error": "Gemini returned an empty response."}, status_code=502)
            return JSONResponse({"reply": reply})
        except Exception as e:
            last_error = e
            err_str = str(e)
            if ("503" in err_str or "UNAVAILABLE" in err_str) and attempt < max_retries:
                await asyncio.sleep(2 ** attempt)  # 1s, then 2s exponential backoff
                continue
            if "503" in err_str or "UNAVAILABLE" in err_str:
                return JSONResponse(
                    {"error": "Gemini is temporarily busy (503). Please try again in a few seconds."},
                    status_code=503,
                )
            return JSONResponse({"error": f"Gemini API error: {err_str}"}, status_code=500)

    return JSONResponse({"error": f"Gemini API error: {str(last_error)}"}, status_code=500)


@app.get("/news", response_class=HTMLResponse)
def news_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    return templates.TemplateResponse("news.html", {"request": request, "user": user, "articles": DEMO_NEWS})


@app.get("/events", response_class=HTMLResponse)
def events_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    return templates.TemplateResponse("events.html", {"request": request, "user": user, "events": EVENTS})


@app.get("/projects", response_class=HTMLResponse)
def projects_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    return templates.TemplateResponse("projects.html", {"request": request, "user": user, "projects": PROJECTS})


@app.get("/jobs", response_class=HTMLResponse)
def jobs_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    return templates.TemplateResponse("jobs.html", {"request": request, "user": user, "jobs": OPPORTUNITIES})


@app.get("/resume", response_class=HTMLResponse)
def resume_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    return templates.TemplateResponse("resume.html", {"request": request, "user": user})


@app.get("/admin", response_class=HTMLResponse)
def admin_page(request: Request):
    user = get_current_user(request)
    if not user:
        return RedirectResponse("/auth", status_code=303)
    conn = get_db()
    anns = conn.execute("SELECT * FROM announcements ORDER BY id DESC").fetchall()
    conn.close()
    return templates.TemplateResponse("admin.html", {"request": request, "user": user, "announcements": anns, "course_count": len(COURSES)})


@app.post("/admin/announce")
def add_announcement(request: Request, message: str = Form(...)):
    conn = get_db()
    conn.execute("INSERT INTO announcements (message) VALUES (?)", (message,))
    conn.commit()
    conn.close()
    return RedirectResponse("/admin", status_code=303)
