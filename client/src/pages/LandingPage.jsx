import React from 'react';
import { Link } from 'react-router-dom';
import {
  Rocket,
  Globe,
  Youtube,
  Brain,
  Calendar,
  Award,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const FEATURES = [
  {
    icon: Globe,
    title: '2 Preferred Learning Languages',
    desc: 'Keep the entire interface in clean English while learning from curated YouTube playlists & notes in your 2 chosen languages.',
  },
  {
    icon: Youtube,
    title: 'Verified YouTube & Platforms',
    desc: 'Hand-picked channels (CodeWithHarry, Telusko, StatQuest, Striver, Abdul Bari) plus free & paid courses on NPTEL, Coursera & freeCodeCamp.',
  },
  {
    icon: Brain,
    title: 'Career Pilot AI Assistant',
    desc: 'Ask doubts, debug code, summarize lessons, and request explanations in either of your two selected languages.',
  },
  {
    icon: Calendar,
    title: 'Study Without Stress Timetable',
    desc: 'AI-personalized daily schedule built around your college timings, sleep, breaks, and weekly holidays.',
  },
  {
    icon: BookOpen,
    title: 'Assignments & Auto-Evaluation',
    desc: 'Practice MCQs, coding challenges, and descriptive answers with hints, rubric feedback, and retry options.',
  },
  {
    icon: Award,
    title: 'Projects, Hackathons & Resume',
    desc: 'Discover verified hackathons, internships, project ideas, and export an ATS-friendly PDF resume.',
  },
];

export default function LandingPage() {
  const { user, loginDemo } = useApp();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-6">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-white to-purple-50 dark:from-indigo-950/40 dark:via-slate-950 dark:to-purple-950/30" />
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-6">
            <Rocket className="w-3.5 h-3.5" />
            <span>Built for Diploma & B.Tech Students</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Your Personal Learning &{' '}
            <span className="gradient-text">Career Companion</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Learn at your own pace, build real technical skills from zero to advanced, track your progress, and prepare for internships &amp; placements — without stress.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {user ? (
              <Link
                to="/dashboard"
                className="px-6 py-3.5 rounded-2xl gradient-bg text-white font-semibold shadow-lg shadow-indigo-500/25 hover:opacity-95 transition flex items-center gap-2"
              >
                <span>Go to My Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/auth"
                  className="px-6 py-3.5 rounded-2xl gradient-bg text-white font-semibold shadow-lg shadow-indigo-500/25 hover:opacity-95 transition flex items-center gap-2"
                >
                  <span>Start Free Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => loginDemo('student')}
                  className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  Try Instant Demo
                </Link>
              </>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 30+ Structured Courses
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> English UI + Regional Learning
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 100% Beginner-Friendly
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold">Everything You Need to Succeed</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
            Designed to make you excited to open your learning dashboard every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition duration-200"
              >
                <div className="w-11 h-11 rounded-xl gradient-bg text-white flex items-center justify-center mb-4 shadow-md shadow-indigo-500/20">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
