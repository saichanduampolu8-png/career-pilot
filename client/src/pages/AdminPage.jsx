import React, { useState } from 'react';
import { Shield, Plus, Trash2 } from 'lucide-react';
import { COURSES } from '../data/coursesData';

export default function AdminPage() {
  const [announcements, setAnnouncements] = useState([
    'Welcome to Career Pilot! New AI Agents & LLM modules are live.',
  ]);
  const [newAnn, setNewAnn] = useState('');

  const addAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnn.trim()) return;
    setAnnouncements([newAnn, ...announcements]);
    setNewAnn('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Shield className="w-7 h-7 text-purple-600" /> Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500">Manage courses, announcements, events, and student resources.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-500">Total Courses</p>
          <p className="text-3xl font-extrabold mt-1">{COURSES.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-500">Active Announcements</p>
          <p className="text-3xl font-extrabold mt-1">{announcements.length}</p>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <p className="text-xs text-slate-500">Platform Status</p>
          <p className="text-xl font-bold text-emerald-600 mt-1">All Systems Healthy</p>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5 space-y-4">
        <h2 className="font-bold">Post Platform Announcement</h2>
        <form onSubmit={addAnnouncement} className="flex gap-2">
          <input
            value={newAnn}
            onChange={(e) => setNewAnn(e.target.value)}
            placeholder="Write an announcement for students..."
            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <button type="submit" className="px-4 py-2 rounded-xl gradient-bg text-white text-xs font-semibold flex items-center gap-1">
            <Plus className="w-4 h-4" /> Post
          </button>
        </form>
        <div className="space-y-2">
          {announcements.map((a, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm">
              <span>{a}</span>
              <button onClick={() => setAnnouncements(announcements.filter((_, idx) => idx !== i))} className="text-rose-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
