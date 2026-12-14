import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileUp, Wand2, Mic, Bookmark, History, Settings, Menu, X, Sparkles, FlaskConical } from 'lucide-react';
import { Logo, cx } from '../ui';
import { useApp } from '../../context/AppContext';

// The running order: the steps read as an innings, so the numbers carry meaning.
const NAV = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/upload', label: 'Upload Resume', icon: FileUp, step: 1 },
  { to: '/app/generate', label: 'Generate Questions', icon: Wand2, step: 2 },
  { to: '/app/mock', label: 'Mock Interview', icon: Mic, step: 3 },
  { to: '/app/saved', label: 'Saved Questions', icon: Bookmark },
  { to: '/app/history', label: 'Interview History', icon: History },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

function ModeBadge() {
  const { aiActive, health } = useApp();
  if (!health.checked) return null;
  return (
    <Link
      to="/app/settings"
      className="group flex items-stretch overflow-hidden rounded-md ring-1 ring-navy-200 transition hover:ring-navy-300"
    >
      <span className={cx('caps flex items-center gap-1.5 px-2.5 text-[11px] font-extrabold', aiActive ? 'bg-pitch text-white' : 'bg-gold text-ink')}>
        <span className={cx('h-1.5 w-1.5 rounded-full', aiActive ? 'bg-white' : 'bg-ink')} />
        {aiActive ? 'Live' : 'Demo'}
      </span>
      <span className="flex flex-1 items-center gap-2 bg-navy-50 px-3 py-2 text-xs font-semibold text-navy-700 group-hover:text-navy-900">
        {aiActive ? <Sparkles className="h-3.5 w-3.5 text-pitch-light" /> : <FlaskConical className="h-3.5 w-3.5 text-gold" />}
        {aiActive ? 'Claude AI connected' : 'Runs in your browser'}
      </span>
    </Link>
  );
}

function SidebarContent({ onNavigate }) {
  const { state } = useApp();
  const saved = state.sessions.reduce((n, s) => n + s.questions.filter((q) => q.bookmarked).length, 0);
  const done = { 1: !!state.analysis, 2: state.sessions.length > 0, 3: (state.mocks || []).some((m) => m.completed) };
  return (
    <div className="flex h-full flex-col">
      <Link to="/" className="px-5 pb-7 pt-5" onClick={onNavigate}>
        <Logo />
      </Link>
      <nav className="flex-1 space-y-0.5 px-3" aria-label="App">
        {NAV.map(({ to, label, icon: Icon, step }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cx(
                'group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-[14px] font-semibold transition-[background-color,color] duration-150',
                isActive ? 'bg-crease text-ink' : 'text-navy-500 hover:bg-navy-100/60 hover:text-navy-900'
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span aria-hidden className="absolute -left-3 inset-y-1 w-1.5 -skew-x-12 bg-gold" />}
                {step ? (
                  <span
                    className={cx(
                      'caps flex h-[18px] w-[18px] items-center justify-center rounded-sm text-[11px] font-extrabold',
                      isActive ? 'bg-ink text-gold' : done[step] ? 'bg-pitch text-white' : 'bg-navy-100 text-navy-500 group-hover:text-navy-800'
                    )}
                    title={done[step] ? 'Done' : undefined}
                  >
                    {step}
                  </span>
                ) : (
                  <Icon className={cx('h-[18px] w-[18px]', isActive ? 'text-ink' : 'text-navy-400 group-hover:text-navy-700')} />
                )}
                <span className="flex-1">{label}</span>
                {label === 'Saved Questions' && saved > 0 && (
                  <span className={cx('rounded-sm px-1.5 py-0.5 text-[11px] font-extrabold', isActive ? 'bg-ink text-gold' : 'bg-gold text-ink')}>{saved}</span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-3 p-4">
        {state.resume && (
          <div className="rounded-md bg-navy-50 p-3 ring-1 ring-navy-100">
            <div className="caps text-[11px] font-bold text-navy-400">At the crease</div>
            <div className="mt-0.5 truncate text-sm font-semibold text-navy-800">{state.analysis?.name || state.resume.fileName}</div>
          </div>
        )}
        <ModeBadge />
      </div>
    </div>
  );
}

/** Plays a broadcast wipe across the content area whenever the route changes. */
function useRouteWipe(pathname) {
  const [key, setKey] = useState(0);
  const clear = () => setKey((k) => -Math.abs(k));
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setKey((k) => Math.abs(k) + 1);
  }, [pathname]);
  return [key, clear];
}

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [wipe, clearWipe] = useRouteWipe(pathname);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => (document.body.style.overflow = '');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="floodlit min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-navy-100 bg-[#081029] lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-navy-100 bg-[#081029]/95 px-4 backdrop-blur lg:hidden">
        <Link to="/">
          <Logo />
        </Link>
        <button onClick={() => setOpen(true)} className="rounded-md p-2 text-navy-600 hover:bg-navy-100" aria-label="Open menu" aria-expanded={open}>
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile drawer */}
      <div className={cx('fixed inset-0 z-50 lg:hidden', open ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!open}>
        <div className={cx('absolute inset-0 bg-black/60 transition-opacity duration-200', open ? 'opacity-100' : 'opacity-0')} onClick={() => setOpen(false)} />
        <aside
          className={cx(
            'absolute inset-y-0 left-0 w-72 max-w-[85%] bg-[#081029] shadow-lift transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
            open ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <button onClick={() => setOpen(false)} className="absolute right-3 top-4 rounded-md p-2 text-navy-500 hover:bg-navy-100" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </aside>
      </div>

      <main className="relative lg:pl-64">
        {wipe > 0 && <div key={`w${wipe}`} className="route-wipe" onAnimationEnd={clearWipe} aria-hidden />}
        <div key={pathname} className="route-enter mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
