import React, { useState } from 'react';
import { Bookmark, Download, Plus, Search } from 'lucide-react';
import { COURSES } from '../data/coursesData';
import { useApp } from '../context/AppContext';

export default function NotesPage() {
  const { bookmarks, toggleBookmark, personalNotes, addPersonalNote } = useApp();
  const [query, setQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const allNotes = COURSES.flatMap((c) =>
    c.notes.map((n) => ({ ...n, courseTitle: c.title, courseId: c.id }))
  ).filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.courseTitle.toLowerCase().includes(query.toLowerCase())
  );

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    addPersonalNote({ title: newTitle, content: newContent });
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Learning Notes &amp; Study Material</h1>
          <p className="text-sm text-slate-500">Bookmark, download, and add your own revision notes.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm"
          />
        </div>
      </div>

      {/* Add Personal Note */}
      <form onSubmit={handleAddNote} className="glass-card rounded-2xl p-5 space-y-3">
        <h2 className="font-bold text-sm flex items-center gap-2">
          <Plus className="w-4 h-4 text-indigo-600" /> Add Personal Revision Note
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Note title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            placeholder="Key takeaway or formula..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            className="md:col-span-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>
        <button type="submit" className="px-4 py-2 rounded-xl gradient-bg text-white text-xs font-semibold">
          Save Personal Note
        </button>
      </form>

      {personalNotes.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-bold text-lg">Your Personal Notes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {personalNotes.map((pn) => (
              <div key={pn.id} className="glass-card rounded-2xl p-4">
                <p className="font-bold text-sm">{pn.title}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{pn.content}</p>
                <p className="text-[11px] text-slate-400 mt-2">Saved on {pn.createdAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Course Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {allNotes.map((n) => {
          const isBookmarked = bookmarks.includes(n.id);
          return (
            <div key={n.id} className="glass-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold">
                  {n.courseTitle} • {n.language}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(n.id)}
                    className={`p-1.5 rounded-lg ${isBookmarked ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400'}`}
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600"
                    title="Download / Print PDF"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-bold text-base">{n.title}</h3>
              <p className="text-xs text-slate-500">{n.summary}</p>
              <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl">{n.content}</p>
              <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                Interview Q: {n.interviewQ}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
