import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AppContext = createContext(null);

const DEFAULT_USER = {
  id: 'demo-student-1',
  fullName: 'Aarav Sharma',
  email: 'aarav.student@careerpilot.edu',
  degree: 'B.Tech',
  branch: 'Computer Science & AI',
  year: '2nd Year',
  primaryLanguage: 'Telugu',
  secondaryLanguage: 'English',
  streakDays: 5,
  xp: 420,
  role: 'student',
};

const INITIAL_PROGRESS = {
  python: { completedLessons: ['Introduction to Python', 'Environment Setup & Core Syntax'], progress: 72, lastLesson: 'Functions & Loops' },
  'machine-learning': { completedLessons: ['Introduction to Machine Learning'], progress: 27, lastLesson: 'Linear Regression Intuition' },
  react: { completedLessons: ['Components & Props'], progress: 35, lastLesson: 'useState & useEffect' },
};

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('cp_dark') === 'true');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cp_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeResourceLang, setActiveResourceLang] = useState(() => localStorage.getItem('cp_active_lang') || 'All');
  const [progressMap, setProgressMap] = useState(() => {
    const saved = localStorage.getItem('cp_progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });
  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem('cp_submissions');
    return saved ? JSON.parse(saved) : [];
  });
  const [personalNotes, setPersonalNotes] = useState(() => {
    const saved = localStorage.getItem('cp_notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('cp_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('cp_dark', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    if (user) localStorage.setItem('cp_user', JSON.stringify(user));
    else localStorage.removeItem('cp_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cp_progress', JSON.stringify(progressMap));
  }, [progressMap]);

  useEffect(() => {
    localStorage.setItem('cp_submissions', JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem('cp_notes', JSON.stringify(personalNotes));
  }, [personalNotes]);

  useEffect(() => {
    localStorage.setItem('cp_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const registerStudent = async (formData) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });
      if (error) throw error;
      if (data.user) {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          full_name: formData.fullName,
          email: formData.email,
          degree: formData.degree,
          branch: formData.branch,
          primary_language: formData.primaryLanguage,
          secondary_language: formData.secondaryLanguage,
        });
      }
    }
    const newUser = {
      ...DEFAULT_USER,
      ...formData,
      id: `student-${Date.now()}`,
      streakDays: 1,
      xp: 50,
    };
    setUser(newUser);
    setActiveResourceLang('All');
    return newUser;
  };

  const loginDemo = (role = 'student') => {
    setUser({ ...DEFAULT_USER, role });
    setActiveResourceLang('All');
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  };

  const updateLanguages = (primaryLanguage, secondaryLanguage) => {
    setUser((prev) => (prev ? { ...prev, primaryLanguage, secondaryLanguage } : prev));
    setActiveResourceLang('All');
  };

  const completeLesson = (courseId, lessonTitle) => {
    setProgressMap((prev) => {
      const curr = prev[courseId] || { completedLessons: [], progress: 0, lastLesson: lessonTitle };
      if (curr.completedLessons.includes(lessonTitle)) return prev;
      const updatedLessons = [...curr.completedLessons, lessonTitle];
      const progress = Math.min(100, curr.progress + 15);
      return {
        ...prev,
        [courseId]: { completedLessons: updatedLessons, progress, lastLesson: lessonTitle },
      };
    });
    setUser((prev) => (prev ? { ...prev, xp: (prev.xp || 0) + 25 } : prev));
  };

  const recordSubmission = (submission) => {
    setSubmissions((prev) => [submission, ...prev]);
    setUser((prev) => (prev ? { ...prev, xp: (prev.xp || 0) + 40 } : prev));
  };

  const toggleBookmark = (noteId) => {
    setBookmarks((prev) => (prev.includes(noteId) ? prev.filter((id) => id !== noteId) : [...prev, noteId]));
  };

  const addPersonalNote = (note) => {
    setPersonalNotes((prev) => [{ id: `pn-${Date.now()}`, ...note, createdAt: new Date().toLocaleDateString() }, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        setDarkMode,
        user,
        registerStudent,
        loginDemo,
        logout,
        updateLanguages,
        activeResourceLang,
        setActiveResourceLang,
        progressMap,
        completeLesson,
        submissions,
        recordSubmission,
        personalNotes,
        addPersonalNote,
        bookmarks,
        toggleBookmark,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
