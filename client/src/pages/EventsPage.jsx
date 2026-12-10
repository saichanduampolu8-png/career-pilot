import React, { useState } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { EVENTS } from '../data/ecosystemData';

const FILTERS = ['All', 'Online', 'Offline', 'Free', 'Hackathons', 'Workshops', 'AI events', 'Coding events'];

export default function EventsPage() {
  const [filter, setFilter] = useState('All');

  const filtered = EVENTS.filter((e) => {
    if (filter === 'All') return true;
    if (filter === 'Online' || filter === 'Offline') return e.mode === filter;
    if (filter === 'Free') return e.isFree;
    return e.category === filter;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Workshops &amp; Hackathons</h1>
        <p className="text-sm text-slate-500">Discover upcoming hackathons, AI workshops, and coding competitions.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${filter === f ? 'gradient-bg text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((evt) => (
          <div key={evt.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-semibold">
                  {evt.category} • {evt.mode}
                </span>
                <span className="text-emerald-600 font-semibold">{evt.isFree ? 'Free' : 'Paid'}</span>
              </div>
              <h2 className="font-bold text-lg">{evt.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{evt.organizer}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{evt.description}</p>
              <div className="mt-3 text-xs text-slate-500 space-y-1">
                <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Date: {evt.date} (Deadline: {evt.deadline})</p>
                <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {evt.location} • Prize: {evt.prize}</p>
              </div>
            </div>
            <a href={evt.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline">
              Official Registration <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
