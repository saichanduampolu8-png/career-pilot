import React, { useState } from 'react';
import { Calendar, Sparkles, Coffee } from 'lucide-react';

export default function TimetablePage() {
  const [inputs, setInputs] = useState({
    wakeUp: '05:30 AM',
    collegeStart: '08:30 AM',
    collegeEnd: '04:30 PM',
    sleep: '10:30 PM',
    studyHours: '2.5',
    primaryCourse: 'Python',
    secondaryCourse: 'Machine Learning',
  });

  const [schedule, setSchedule] = useState([
    { time: '05:30 AM', activity: 'Morning routine & hydration', type: 'rest' },
    { time: '06:00 AM', activity: 'Python practice (45 mins)', type: 'study' },
    { time: '07:00 AM', activity: 'Breakfast & college preparation', type: 'rest' },
    { time: '08:30 AM', activity: 'College classes', type: 'college' },
    { time: '05:00 PM', activity: 'Rest, snacks & personal time', type: 'rest' },
    { time: '06:15 PM', activity: 'Machine Learning lesson (45 mins)', type: 'study' },
    { time: '07:00 PM', activity: 'Short break & walk', type: 'rest' },
    { time: '07:20 PM', activity: 'Practical assignment (30 mins)', type: 'study' },
    { time: '08:00 PM', activity: 'Dinner & family time', type: 'rest' },
    { time: '08:45 PM', activity: 'Light revision (20 mins)', type: 'study' },
    { time: '09:15 PM', activity: 'Relaxation before sleep', type: 'rest' },
  ]);

  const generateTimetable = (e) => {
    e.preventDefault();
    setSchedule([
      { time: inputs.wakeUp, activity: 'Morning routine & fresh start', type: 'rest' },
      { time: '06:15 AM', activity: `${inputs.primaryCourse} focused practice (45 mins)`, type: 'study' },
      { time: inputs.collegeStart, activity: `College (${inputs.collegeStart} – ${inputs.collegeEnd})`, type: 'college' },
      { time: '05:15 PM', activity: 'Rest & recharge (No screens)', type: 'rest' },
      { time: '06:15 PM', activity: `${inputs.secondaryCourse} lesson (45 mins)`, type: 'study' },
      { time: '07:00 PM', activity: 'Break & stretching', type: 'rest' },
      { time: '07:20 PM', activity: 'Hands-on assignment / mini project', type: 'study' },
      { time: '08:30 PM', activity: 'Dinner & relaxation', type: 'rest' },
      { time: inputs.sleep, activity: 'Sleep (8 hours rest)', type: 'rest' },
    ]);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            Study Without Stress
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">AI Personalized Timetable</h1>
          <p className="text-sm text-slate-500">Consistent daily learning with built-in breaks, rest, and zero burnout.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={generateTimetable} className="glass-card rounded-2xl p-5 space-y-4">
          <h2 className="font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" /> Customize Your Routine
          </h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-semibold block mb-1">Wake-up Time</label>
              <input value={inputs.wakeUp} onChange={(e) => setInputs({ ...inputs, wakeUp: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Sleep Time</label>
              <input value={inputs.sleep} onChange={(e) => setInputs({ ...inputs, sleep: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="font-semibold block mb-1">College Start</label>
              <input value={inputs.collegeStart} onChange={(e) => setInputs({ ...inputs, collegeStart: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
            <div>
              <label className="font-semibold block mb-1">College End</label>
              <input value={inputs.collegeEnd} onChange={(e) => setInputs({ ...inputs, collegeEnd: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </div>
          </div>
          <div className="text-xs">
            <label className="font-semibold block mb-1">Primary Course</label>
            <input value={inputs.primaryCourse} onChange={(e) => setInputs({ ...inputs, primaryCourse: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <div className="text-xs">
            <label className="font-semibold block mb-1">Secondary Course</label>
            <input value={inputs.secondaryCourse} onChange={(e) => setInputs({ ...inputs, secondaryCourse: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <button type="submit" className="w-full py-2.5 rounded-xl gradient-bg text-white text-xs font-semibold">
            Generate Stress-Free Timetable
          </button>
        </form>

        <div className="lg:col-span-2 glass-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-bold flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-600" /> Your Daily Schedule
            </h2>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Coffee className="w-3.5 h-3.5" /> Sunday: Weekly Holiday &amp; Light Revision
            </span>
          </div>
          <div className="space-y-2">
            {schedule.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-sm">
                <span className="font-bold text-indigo-600 w-24 shrink-0">{item.time}</span>
                <span className="flex-1">{item.activity}</span>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${item.type === 'study' ? 'bg-indigo-100 text-indigo-700' : item.type === 'college' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
