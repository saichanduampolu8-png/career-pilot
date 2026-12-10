import React from 'react';
import { Briefcase, ExternalLink } from 'lucide-react';
import { OPPORTUNITIES } from '../data/ecosystemData';

export default function JobsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Briefcase className="w-7 h-7 text-indigo-600" /> Internships &amp; Fresher Jobs
        </h1>
        <p className="text-sm text-slate-500">Curated opportunities suitable for Diploma and B.Tech students (Demo Listings).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {OPPORTUNITIES.map((job) => (
          <div key={job.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                {job.type}
              </span>
              <h2 className="font-bold text-lg mt-2">{job.title}</h2>
              <p className="text-xs text-slate-500">{job.company} • {job.location}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">Eligibility: {job.eligibility}</p>
              <p className="text-xs font-semibold text-indigo-600 mt-1">{job.stipend}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {job.skills.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px]">{s}</span>
                ))}
              </div>
            </div>
            <a href={job.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline">
              Apply Now <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
