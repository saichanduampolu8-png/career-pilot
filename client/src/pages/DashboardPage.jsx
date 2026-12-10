import React from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  Trophy,
  PlayCircle,
  BookOpen,
  Calendar,
  Newspaper,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES, SUPPORTED_LANGUAGES } from '../data/coursesData';
import { BADGES, DEMO_NEWS, EVENTS } from '../data/ecosystemData';

export default function DashboardPage() {
  const { user, progressMap, submissions, updateLanguages } = useApp();

  const enrolledIds = Object.keys(progressMap);
  const continueCourses = COURSES.filter((c) => enrolledIds.includes(c.id));
  const recommendedCourses = COURSES.filter((c) => !enrolledIds.includes(c.id)).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-3xl gradient-bg text-white p-6 sm:p-8 shadow-xl shadow-indigo-500/20 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-indigo-100 text-xs sm:text-sm font-medium">
            {user?.degree} • {user?.branch} • {user?.year}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Welcome back, {user?.fullName || 'Student'}! 👋
          </h1>
          <p className="text-indigo-100 text-sm mt-2 max-w-xl">
            Learn at your own pace. Your interface is in English, and your learning resources are tailored for{' '}
            <span className="font-bold text-white">{user?.primaryLanguage}</span> &amp;{' '}
            <span className="font-bold text-white">{user?.secondaryLanguage}</span>.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 flex items-center gap-3">
            <Flame className="w-6 h-6 text-amber-300" />
            <div>
              <p className="text-xs text-indigo-100">Streak</p>
              <p className="font-bold text-lg">{user?.streakDays || 1} Days</p>
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 flex items-center gap-3">
            <Trophy className="w-6 h-6 text-yellow-300" />
            <div>
              <p className="text-xs text-indigo-100">XP Points</p>
              <p className="font-bold text-lg">{user?.xp || 0} XP</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Language Switcher */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm font-semibold">
          Preferred Learning Languages:{' '}
          <span className="text-indigo-600 dark:text-indigo-400">
            {user?.primaryLanguage} &amp; {user?.secondaryLanguage}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span>Change:</span>
          <select
            value={user?.primaryLanguage}
            onChange={(e) => updateLanguages(e.target.value, user?.secondaryLanguage)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            {SUPPORTED_LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <span>+</span>
          <select
            value={user?.secondaryLanguage}
            onChange={(e) => updateLanguages(user?.primaryLanguage, e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
          >
            {SUPPORTED_LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Continue Where You Left Off */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-indigo-600" />
            <span>Continue Where You Left Off</span>
          </h2>
          <Link to="/courses" className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-1">
            View All Courses <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {continueCourses.map((course) => {
            const p = progressMap[course.id];
            return (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="glass-card rounded-2xl p-5 hover:border-indigo-400 transition group"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-medium">
                    {course.category}
                  </span>
                  <span>{p.progress}%</span>
                </div>
                <h3 className="font-bold text-lg group-hover:text-indigo-600 transition">{course.title}</h3>
                <p className="text-xs text-slate-500 mt-1">Last lesson: {p.lastLesson}</p>
                <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full gradient-bg rounded-full" style={{ width: `${p.progress}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Goals, Badges, Timetable & News */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Goals & Assignments */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <h3 className="font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>Today&apos;s Learning Goals</span>
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900">
              <span>Complete 1 Python lesson</span>
              <span className="text-xs text-emerald-600 font-semibold">Done</span>
            </li>
            <li className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900">
              <span>Submit 1 practical assignment</span>
              <span className="text-xs text-amber-600 font-semibold">{submissions.length} submitted</span>
            </li>
            <li className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900">
              <span>Review 10 mins of Notes</span>
              <Link to="/notes" className="text-xs text-indigo-600 font-semibold hover:underline">
                Open Notes
              </Link>
            </li>
          </ul>
          <div className="pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Achievement Badges</h4>
            <div className="grid grid-cols-2 gap-2">
              {BADGES.map((b) => (
                <div key={b.id} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center gap-2 text-xs">
                  <span className="text-lg">{b.icon}</span>
                  <span className="font-semibold">{b.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <span>Upcoming Events</span>
            </h3>
            <Link to="/events" className="text-xs text-indigo-600 font-semibold hover:underline">
              Explore
            </Link>
          </div>
          <div className="space-y-3">
            {EVENTS.slice(0, 3).map((evt) => (
              <div key={evt.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900">
                <p className="font-semibold text-sm">{evt.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {evt.date} • {evt.mode} • {evt.isFree ? 'Free' : 'Paid'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Tech News */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-blue-600" />
              <span>Latest Tech News</span>
            </h3>
            <Link to="/news" className="text-xs text-indigo-600 font-semibold hover:underline">
              Read All
            </Link>
          </div>
          <div className="space-y-3">
            {DEMO_NEWS.slice(0, 3).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900">
                <p className="font-semibold text-sm line-clamp-1">{n.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {n.category} • {n.publishedAt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Courses */}
      <section>
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <span>Recommended For You</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendedCourses.map((c) => (
            <Link key={c.id} to={`/courses/${c.id}`} className="glass-card rounded-2xl p-5 hover:border-indigo-400 transition">
              <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">{c.category}</span>
              <h3 className="font-bold text-lg mt-1">{c.title}</h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{c.description}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-medium text-indigo-600">
                <span>{c.level}</span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Start
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
