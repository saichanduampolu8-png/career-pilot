import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Sparkles, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/coursesData';

export default function AnalyticsPage() {
  const { progressMap, submissions } = useApp();

  const chartData = Object.entries(progressMap).map(([id, data]) => {
    const course = COURSES.find((c) => c.id === id);
    return {
      name: course?.title || id,
      progress: data.progress,
      lessons: data.completedLessons.length,
    };
  });

  const avgScore =
    submissions.length > 0
      ? Math.round(submissions.reduce((acc, s) => acc + s.score, 0) / submissions.length)
      : 82;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Your Learning Performance</h1>
        <p className="text-sm text-slate-500">Encouraging insights to help you grow steadily every week.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-500">Enrolled Courses</p>
          <p className="text-3xl font-extrabold mt-1">{Object.keys(progressMap).length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-500">Assignments Submitted</p>
          <p className="text-3xl font-extrabold mt-1">{submissions.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-500">Average Assignment Score</p>
          <p className="text-3xl font-extrabold mt-1 text-emerald-600">{avgScore}%</p>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-600" /> Course Progress (%)
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="progress" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800">
        <h3 className="font-bold flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
          <Sparkles className="w-5 h-5" /> AI Encouraging Feedback
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">
          You are making great progress! Consistency beats intensity — spending just 30 minutes revising Machine Learning notes this week will boost your confidence.
        </p>
      </div>
    </div>
  );
}
