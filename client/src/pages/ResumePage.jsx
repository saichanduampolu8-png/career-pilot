import React, { useState } from 'react';
import { FileText, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ResumePage() {
  const { user } = useApp();
  const [resume, setResume] = useState({
    name: user?.fullName || 'Aarav Sharma',
    email: user?.email || 'aarav@college.edu',
    phone: '+91 98765 43210',
    education: `${user?.degree || 'B.Tech'} in ${user?.branch || 'Computer Science'} (${user?.year || '2nd Year'})`,
    skills: 'Python, JavaScript, React.js, SQL, Machine Learning, Git',
    projects: 'Smart Campus Attendance System (Python, OpenCV)\nPersonal Expense Tracker (React, Tailwind CSS)',
    achievements: 'Smart India Hackathon Participant\n5-Day Career Pilot Learning Streak',
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between no-print">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <FileText className="w-7 h-7 text-indigo-600" /> AI Resume Builder
          </h1>
          <p className="text-sm text-slate-500">Edit your details and export a clean PDF resume.</p>
        </div>
        <button onClick={() => window.print()} className="px-4 py-2.5 rounded-xl gradient-bg text-white text-xs font-semibold flex items-center gap-2">
          <Printer className="w-4 h-4" /> Download / Print PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-5 space-y-3 no-print">
          {Object.entries(resume).map(([key, val]) => (
            <div key={key}>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">{key}</label>
              {key === 'projects' || key === 'achievements' ? (
                <textarea rows={3} value={val} onChange={(e) => setResume({ ...resume, [key]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm" />
              ) : (
                <input value={val} onChange={(e) => setResume({ ...resume, [key]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm" />
              )}
            </div>
          ))}
        </div>

        {/* Live Preview */}
        <div className="bg-white text-slate-900 rounded-2xl p-8 shadow-lg border border-slate-200 space-y-5">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-extrabold">{resume.name}</h2>
            <p className="text-xs text-slate-600 mt-1">{resume.email} • {resume.phone}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">Education</h3>
            <p className="text-sm">{resume.education}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">Technical Skills</h3>
            <p className="text-sm">{resume.skills}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">Projects</h3>
            <p className="text-sm whitespace-pre-line">{resume.projects}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-1">Achievements</h3>
            <p className="text-sm whitespace-pre-line">{resume.achievements}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
