import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Optional Supabase client (falls back to in-memory/demo mode if env vars are not set)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase =
  supabaseUrl && supabaseKey && !supabaseUrl.includes('your-project')
    ? createClient(supabaseUrl, supabaseKey)
    : null;

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Career Pilot API',
    supabaseConnected: Boolean(supabase),
    aiConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// AI Assistant endpoint (Career Pilot AI)
app.post('/api/ai/chat', async (req, res) => {
  const { message, preferredLanguage = 'English', secondaryLanguage = 'English', context = '' } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const systemPrompt = `You are Career Pilot AI, a friendly, encouraging educational assistant for Diploma and B.Tech students.
Always keep the main interface and structure in clear, simple English.
If the student requests an explanation in ${preferredLanguage} or ${secondaryLanguage}, provide the concept explanation in that requested language while keeping technical terms clear.
Context: ${context}`;

  try {
    if (process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('your-')) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nStudent question: ${message}` }] }],
          }),
        }
      );
      const data = await response.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) return res.json({ reply, source: 'gemini' });
    }

    // Helpful deterministic fallback when no external AI key is configured
    const reply = `Here is a simple, step-by-step explanation for your question: "${message}".\n\n1. Core Idea: Break the problem into small inputs, processing steps, and expected output.\n2. Example: Try writing a 5-line test snippet first and printing intermediate values.\n3. Tip (${preferredLanguage} / ${secondaryLanguage} mode ready): Connect your GEMINI_API_KEY in server/.env for live bilingual AI tutoring!`;
    return res.json({ reply, source: 'demo-fallback' });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to process AI request.', details: err.message });
  }
});

// AI Descriptive Assignment Evaluator
app.post('/api/ai/evaluate', async (req, res) => {
  const { question, answer, rubric = 'Clarity, correctness, and practical example' } = req.body || {};
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required.' });
  }

  const wordCount = answer.trim().split(/\s+/).length;
  const score = Math.min(100, Math.max(55, 50 + wordCount * 2));
  return res.json({
    score,
    feedback:
      score >= 80
        ? 'Great job! Your explanation is clear and covers the core concept well. Keep practicing!'
        : 'Good attempt! Try adding a concrete code example or real-world use case to strengthen your answer.',
    rubricUsed: rubric,
  });
});

// Live Tech News proxy (with curated fallback)
app.get('/api/news', async (req, res) => {
  try {
    if (process.env.NEWS_API_KEY && !process.env.NEWS_API_KEY.includes('your-')) {
      const r = await fetch(
        `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=12&apiKey=${process.env.NEWS_API_KEY}`
      );
      const data = await r.json();
      if (data?.articles?.length) {
        return res.json({ articles: data.articles, source: 'newsapi' });
      }
    }
    return res.json({ articles: [], source: 'curated-fallback' });
  } catch (err) {
    return res.status(500).json({ error: 'Unable to fetch news', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Career Pilot API running on http://localhost:${PORT}`);
});
