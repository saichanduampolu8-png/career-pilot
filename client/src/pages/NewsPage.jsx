import React, { useEffect, useState } from 'react';
import { Newspaper, ExternalLink } from 'lucide-react';
import { DEMO_NEWS } from '../data/ecosystemData';

export default function NewsPage() {
  const [articles, setArticles] = useState(DEMO_NEWS);
  const [isDemo, setIsDemo] = useState(true);

  useEffect(() => {
    fetch('/api/news')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.articles?.length) {
          setArticles(
            data.articles.map((a, i) => ({
              id: `live-${i}`,
              title: a.title,
              description: a.description || 'Read the full story at the official source.',
              category: 'Technology',
              source: a.source?.name || 'Tech News',
              publishedAt: a.publishedAt?.slice(0, 10) || 'Recent',
              url: a.url,
            }))
          );
          setIsDemo(false);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Newspaper className="w-7 h-7 text-blue-600" /> Latest Technology News
          </h1>
          <p className="text-sm text-slate-500">AI, Programming, Robotics, Cybersecurity &amp; Space Tech updates.</p>
        </div>
        {isDemo && (
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
            Demonstration Feed (Add NEWS_API_KEY in server/.env for live headlines)
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {articles.map((n) => (
          <div key={n.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold">
                  {n.category}
                </span>
                <span>{n.publishedAt}</span>
              </div>
              <h2 className="font-bold text-lg">{n.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">{n.description}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-500">{n.source}</span>
              <a href={n.url} target="_blank" rel="noreferrer" className="text-indigo-600 font-semibold flex items-center gap-1 hover:underline">
                Read More <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
