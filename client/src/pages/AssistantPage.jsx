import React, { useState } from 'react';
import { Send, Bot, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AssistantPage() {
  const { user } = useApp();
  const [explainLang, setExplainLang] = useState(user?.primaryLanguage || 'English');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi ${user?.fullName || 'Pilot'}! I'm Career Pilot AI. Ask me to explain any topic, debug an error, or prepare interview questions. You can switch my explanation language between ${user?.primaryLanguage || 'English'} and ${user?.secondaryLanguage || 'English'}!`,
    },
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          preferredLanguage: explainLang,
          secondaryLanguage: user?.secondaryLanguage || 'English',
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
        setLoading(false);
        return;
      }
    } catch {
      // fallback below
    }

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        text: `(${explainLang} Mode) Great question about "${userMsg}"! Start by breaking the concept into inputs, logic, and output. Connect your GEMINI_API_KEY in server/.env for live AI responses.`,
      },
    ]);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Bot className="w-6 h-6 text-indigo-600" /> Career Pilot AI
          </h1>
          <p className="text-xs text-slate-500">Your friendly 24/7 coding &amp; career mentor.</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Globe className="w-4 h-4 text-indigo-600" />
          <span>Explain in:</span>
          {[user?.primaryLanguage || 'Telugu', user?.secondaryLanguage || 'English'].map((lang) => (
            <button
              key={lang}
              onClick={() => setExplainLang(lang)}
              className={`px-3 py-1 rounded-lg font-semibold ${explainLang === lang ? 'gradient-bg text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 h-[500px] flex flex-col justify-between">
        <div className="overflow-y-auto space-y-3 pr-2">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
                  m.role === 'user'
                    ? 'gradient-bg text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && <p className="text-xs text-slate-400">Career Pilot AI is thinking...</p>}
        </div>

        <form onSubmit={sendMessage} className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Ask a doubt, paste an error, or request practice questions..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <button type="submit" className="px-4 py-2.5 rounded-xl gradient-bg text-white font-semibold flex items-center gap-1.5 text-sm">
            <Send className="w-4 h-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
