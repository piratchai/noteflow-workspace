import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  Lock,
  Mail,
  Moon,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import { NotionUser } from '../../types/notion';

interface LoginPageProps {
  theme: 'light' | 'dark';
  users: NotionUser[];
  onToggleTheme: () => void;
  onLoginWithUser: (userId: string) => void;
  onLoginWithEmail: (email: string, name?: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  theme,
  users,
  onToggleTheme,
  onLoginWithUser,
  onLoginWithEmail,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid work or personal email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters (demo mode accepts any 4+ chars).');
      return;
    }
    setError('');
    const derivedName = trimmed.split('@')[0].replace(/[._-]+/g, ' ');
    onLoginWithEmail(trimmed, derivedName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--notion-bg)] text-[var(--notion-text)] transition-colors">
      {/* Top Navigation */}
      <header className="w-full border-b border-[var(--notion-border)] px-6 py-3.5 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-[var(--notion-text)] text-[var(--notion-bg)] flex items-center justify-center font-bold text-base shadow-xs">
            N
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight leading-none">NoteFlow</span>
            <span className="text-[11px] text-[var(--notion-text-muted)]">
              Open Workspace
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-lg border border-[var(--notion-border)] hover:bg-[var(--notion-hover)] text-[var(--notion-text-muted)] hover:text-[var(--notion-text)] transition-colors"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={() => onLoginWithUser(users[0]?.id || 'user_samir')}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--notion-text)] text-[var(--notion-bg)] hover:opacity-90 transition-opacity"
          >
            Try Demo Workspace
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Notion-like Product Pitch */}
        <section className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--notion-border)] bg-[var(--notion-sidebar-bg)] text-xs text-[var(--notion-text-muted)]">
            <Sparkles size={13} className="text-blue-500" />
            <span>Local-First Notion Alternative · Free &amp; Open Source</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.12]">
            Write, plan, and organize.
            <span className="block text-[var(--notion-text-muted)] font-semibold mt-1">
              Your connected workspace.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[var(--notion-text-muted)] max-w-lg leading-relaxed">
            NoteFlow brings together nested pages, slash-command blocks, multi-view databases, and
            built-in AI assistance in a fast, distraction-free workspace.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-lg">
            <div className="p-3.5 rounded-xl border border-[var(--notion-border)] bg-[var(--notion-sidebar-bg)]/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <FileText size={14} className="text-blue-500" />
                <span>Block-Based Editor</span>
              </div>
              <p className="text-xs text-[var(--notion-text-muted)]">
                Headings, toggles, callouts, code, KaTeX math, and slash commands.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--notion-border)] bg-[var(--notion-sidebar-bg)]/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Database size={14} className="text-emerald-500" />
                <span>Multi-View Databases</span>
              </div>
              <p className="text-xs text-[var(--notion-text-muted)]">
                Switch seamlessly between Table, Kanban Board, Calendar, and Gallery.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--notion-border)] bg-[var(--notion-sidebar-bg)]/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Sparkles size={14} className="text-purple-500" />
                <span>Built-in AI Assistant</span>
              </div>
              <p className="text-xs text-[var(--notion-text-muted)]">
                Draft, summarize, and brainstorm directly inside any page with Ctrl+J.
              </p>
            </div>

            <div className="p-3.5 rounded-xl border border-[var(--notion-border)] bg-[var(--notion-sidebar-bg)]/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Users size={14} className="text-amber-500" />
                <span>Instant Local Persistence</span>
              </div>
              <p className="text-xs text-[var(--notion-text-muted)]">
                Your notes stay in your browser with JSON export and Markdown import.
              </p>
            </div>
          </div>
        </section>

        {/* Right: Sign In Card */}
        <section className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-2xl border border-[var(--notion-border)] bg-[var(--notion-card)] shadow-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold tracking-tight">Think it. Make it.</h2>
              <p className="text-xs text-[var(--notion-text-muted)]">
                Sign in to your NoteFlow workspace to continue.
              </p>
            </div>

            {/* Quick Workspace Profiles */}
            {users.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--notion-text-muted)]">
                  Quick Workspace Access
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {users.slice(0, 3).map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => onLoginWithUser(u.id)}
                      className="flex items-center justify-between w-full px-3 py-2 rounded-lg border border-[var(--notion-border)] hover:bg-[var(--notion-hover)] transition-colors text-left"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="h-7 w-7 rounded-full bg-[var(--notion-sidebar-bg)] border border-[var(--notion-border)] flex items-center justify-center text-sm shrink-0">
                          {u.avatar || '👤'}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{u.name}</div>
                          <div className="text-[11px] text-[var(--notion-text-muted)] truncate">
                            {u.email} · {u.role}
                          </div>
                        </div>
                      </div>
                      <ArrowRight size={14} className="text-[var(--notion-text-muted)] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="relative flex items-center">
              <div className="flex-grow border-t border-[var(--notion-border)]" />
              <span className="mx-3 text-[11px] text-[var(--notion-text-muted)]">
                or sign in with email
              </span>
              <div className="flex-grow border-t border-[var(--notion-border)]" />
            </div>

            {/* Email & Password Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-medium text-[var(--notion-text-muted)]">
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--notion-text-muted)]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--notion-border)] bg-[var(--notion-bg)] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[var(--notion-text-muted)]">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--notion-text-muted)]"
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--notion-border)] bg-[var(--notion-bg)] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  />
                </div>
              </div>

              {error && (
                <div className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Continue to NoteFlow</span>
                <ArrowRight size={15} />
              </button>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--notion-text-muted)] pt-1">
              <CheckCircle2 size={12} className="text-emerald-500" />
              <span>No external server required · Data saved locally in browser</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
