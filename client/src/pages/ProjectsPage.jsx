import React, { useState } from 'react';
import { FolderGit2, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/ecosystemData';

const CATS = ['All', 'AIML projects', 'Web development projects', 'Java projects', 'Data science projects', 'Final-year projects'];

export default function ProjectsPage() {
  const [cat, setCat] = useState('All');
  const filtered = PROJECTS.filter((p) => cat === 'All' || p.category === cat);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <FolderGit2 className="w-7 h-7 text-indigo-600" /> Project Explorer
        </h1>
        <p className="text-sm text-slate-500">Build portfolio-ready projects based on your completed courses.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${cat === c ? 'gradient-bg text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-indigo-600">{p.category}</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">{p.difficulty}</span>
            </div>
            <h2 className="font-bold text-lg">{p.title}</h2>
            <p className="text-xs text-slate-500">Problem: {p.problem}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.technologies.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium">
                  {t}
                </span>
              ))}
            </div>
            <ul className="text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 space-y-1">
              {p.steps.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline">
              GitHub References <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
