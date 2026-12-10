import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass,
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
  Globe,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/courses', label: 'Courses' },
  { to: '/notes', label: 'Notes' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/timetable', label: 'Timetable' },
  { to: '/assistant', label: 'Career Pilot AI' },
  { to: '/news', label: 'Tech News' },
  { to: '/events', label: 'Events' },
  { to: '/projects', label: 'Projects' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/resume', label: 'Resume' },
];

export default function Navbar() {
  const { user, darkMode, setDarkMode, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center text-white shadow-md shadow-indigo-500/25">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight gradient-text">CAREER PILOT</span>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 -mt-1 hidden sm:block">
              Personal Learning & Career Companion
            </p>
          </div>
        </Link>

        {user && (
          <nav className="hidden xl:flex items-center gap-1 overflow-x-auto">
            {NAV_LINKS.map((link) => {
              const active = location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {user && (
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-medium border border-blue-200/70 dark:border-blue-800/60">
              <Globe className="w-3.5 h-3.5" />
              <span>
                {user.primaryLanguage} + {user.secondaryLanguage}
              </span>
            </div>
          )}

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {user ? (
            <>
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Shield className="w-3.5 h-3.5 text-purple-600" />
                <span>Admin</span>
              </Link>
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 rounded-xl gradient-bg text-white text-xs sm:text-sm font-semibold shadow-md shadow-indigo-500/20 hover:opacity-95 transition flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Started</span>
            </Link>
          )}
        </div>
      </div>

      {user && mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300"
          >
            Admin Panel
          </Link>
          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-rose-50 dark:bg-rose-950/40 text-rose-600 text-left"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
