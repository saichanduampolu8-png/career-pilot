import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "career_pilot.db"


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            degree TEXT DEFAULT 'B.Tech',
            branch TEXT DEFAULT 'Computer Science',
            year TEXT DEFAULT '2nd Year',
            primary_language TEXT DEFAULT 'Telugu',
            secondary_language TEXT DEFAULT 'English',
            streak_days INTEGER DEFAULT 5,
            xp INTEGER DEFAULT 420
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS course_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT NOT NULL,
            course_id TEXT NOT NULL,
            completed_lessons TEXT DEFAULT '',
            progress INTEGER DEFAULT 0,
            last_lesson TEXT DEFAULT '',
            UNIQUE(user_email, course_id)
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT NOT NULL,
            course_id TEXT NOT NULL,
            assignment_id TEXT NOT NULL,
            score INTEGER NOT NULL,
            feedback TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS personal_notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS announcements (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )

    # Seed demo user if not exists
    cur.execute("SELECT id FROM users WHERE email = ?", ("demo@careerpilot.edu",))
    if not cur.fetchone():
        cur.execute(
            """
            INSERT INTO users (full_name, email, password, degree, branch, year, primary_language, secondary_language, streak_days, xp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            ("Aarav Sharma", "demo@careerpilot.edu", "demo123", "B.Tech", "Computer Science & AI", "2nd Year", "Telugu", "English", 5, 420),
        )
        cur.execute(
            "INSERT OR IGNORE INTO course_progress (user_email, course_id, completed_lessons, progress, last_lesson) VALUES (?, ?, ?, ?, ?)",
            ("demo@careerpilot.edu", "python", "Introduction to Python", 72, "Functions & Loops"),
        )
        cur.execute(
            "INSERT OR IGNORE INTO course_progress (user_email, course_id, completed_lessons, progress, last_lesson) VALUES (?, ?, ?, ?, ?)",
            ("demo@careerpilot.edu", "machine-learning", "Introduction to Machine Learning", 27, "Linear Regression Intuition"),
        )

    cur.execute("SELECT COUNT(*) FROM announcements")
    if cur.fetchone()[0] == 0:
        cur.execute("INSERT INTO announcements (message) VALUES (?)", ("Welcome to Career Pilot (Python Edition)! New AI Agents & LLM modules are live.",))

    conn.commit()
    conn.close()
