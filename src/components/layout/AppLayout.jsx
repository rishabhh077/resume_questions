import { useEffect, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileUp, Wand2, Mic, Bookmark, History, Settings, Menu, X, Sparkles, FlaskConical } from 'lucide-react';
import { Logo, cx } from '../ui';
import { useApp } from '../../context/AppContext';

// The running order: the three steps are a sequence, so the numbers carry meaning.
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
      className="group flex items-center gap-2.5 rounded-sm bg-black/25 px-3 py-2.5 ring-1 ring-inset ring-white/[0.1] transition hover:ring-white/25"
    >
      <span className={cx('caps flex items-center gap-1.5 text-[10.5px]', aiActive ? 'text-mint' : 'text-lumen')}>
        <span className={cx('live-dot h-1.5 w-1.5 rounded-full', aiActive ? 'bg-mint' : 'bg-lumen')} />
        {aiActive ? 'Live' : 'Demo'}
      </span>
      <span className="flex flex-1 items-center gap-2 text-xs text-navy-500 group-hover:text-navy-800">
        {aiActive ? <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} /> : <FlaskConical className="h-3.5 w-3.5" strokeWidth={1.75} />}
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
                'group relative flex items-center gap-3 rounded-sm px-3 py-2.5 text-[14px] transition-[background-color,color] duration-200',
                isActive ? 'bg-white/[0.07] text-navy-900 ring-1 ring-inset ring-white/[0.1]' : 'text-navy-500 hover:bg-white/[0.04] hover:text-navy-900'
              )
            }
          >
            {({ isActive }) => (
              <>
                {step ? (
                  <span
                    className={cx(
                      'flex h-[18px] w-[18px] items-center justify-center rounded-[2px] text-[10.5px] tabular-nums ring-1 ring-inset',
                      done[step] ? 'bg-mint/15 text-mint ring-mint/50' : isActive ? 'text-lumen ring-lumen/60' : 'text-navy-500 ring-white/20 group-hover:text-navy-800'
                    )}
                    title={done[step] ? 'Done' : undefined}
                  >
                    {step}
                  </span>
                ) : (
                  <Icon strokeWidth={1.6} className={cx('h-[18px] w-[18px]', isActive ? 'text-lumen' : 'text-navy-400 group-hover:text-navy-700')} />
                )}
                <span className="flex-1">{label}</span>
                {isActive && <span aria-hidden className="h-1 w-1 rounded-full bg-lumen shadow-[0_0_8px_2px_rgba(201,179,255,0.6)]" />}
                {label === 'Saved Questions' && saved > 0 && (
                  <span className="rounded-sm bg-white/[0.08] px-1.5 py-0.5 text-[11px] tabular-nums text-navy-800">{saved}</span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-3 p-4">
        {state.resume && (
          <div className="border-t border-white/[0.07] px-1 pt-3">
            <div className="caps text-[10.5px] text-navy-400">Preparing</div>
            <div className="mt-1 truncate text-sm text-navy-800">{state.analysis?.name || state.resume.fileName}</div>
          </div>
        )}
        <ModeBadge />
      </div>
    </div>
  );
}

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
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
    <div className="stage stage-quiet min-h-screen">
      {/* Desktop sidebar */}
      <aside className="smoke fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-white/[0.07] lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <header className="smoke sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/[0.07] px-4 lg:hidden">
        <Link to="/">
          <Logo />
        </Link>
        <button onClick={() => setOpen(true)} className="rounded-sm p-2 text-navy-600 hover:bg-white/[0.06]" aria-label="Open menu" aria-expanded={open}>
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile drawer */}
      <div className={cx('fixed inset-0 z-50 lg:hidden', open ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!open}>
        <div className={cx('absolute inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} onClick={() => setOpen(false)} />
        <aside
          className={cx(
            'm-drawer absolute inset-y-0 left-0 w-72 max-w-[85%] border-r border-white/[0.07] bg-[#14171c] shadow-lift transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
            open ? 'translate-x-0' : '-translate-x-full'
          )}
          data-open={open}
        >
          <button onClick={() => setOpen(false)} className="absolute right-3 top-4 rounded-sm p-2 text-navy-500 hover:bg-white/[0.06]" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </aside>
      </div>

      <main className="relative lg:pl-64">
        <div key={pathname} className="route-enter mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
