# Career Pilot — Your Personal Learning & Career Companion

An AI-powered educational web application built for **Diploma and B.Tech students** using React.js, Tailwind CSS, Node.js, Express.js, Recharts, and Supabase/PostgreSQL.

## Key Features
- **English-Only UI + 2 Preferred Learning Languages**: Interface stays in English while YouTube playlists, courses, and notes filter to the student's 2 selected languages.
- **Complete Course Library**: 30+ courses across Programming, Artificial Intelligence, Web Development, Data Science, and Other Technologies.
- **Interactive Assignments & AI Evaluation**: MCQs, short-answer rubric evaluation, and coding exercises with hints and retry support.
- **Study Without Stress**: AI-personalized timetable generator, Career Pilot AI assistant, Recharts analytics, Notes, Tech News, Hackathons, Projects, Internships, Resume Builder, and Admin Dashboard.

## Setup Instructions

### 1. Database (Supabase)
1. Create a free project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the Supabase SQL Editor.

### 2. Backend (`server/`)
```bash
cd server
cp .env.example .env
# Fill in SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, GEMINI_API_KEY, NEWS_API_KEY
npm install
npm run dev
```

### 3. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`. (Includes an **Instant Demo** mode so you can explore every feature immediately even before adding API keys.)

## Deployment
- **Frontend**: Deploy `client/` to Vercel (`npm run build`, output `dist`).
- **Backend**: Deploy `server/` to Render or Railway with your `.env` variables.
