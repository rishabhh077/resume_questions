import { forwardRef, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertTriangle, Info, PencilLine } from 'lucide-react';
import { useApp } from '../context/AppContext';

const cx = (...c) => c.filter(Boolean).join(' ');
export { cx };

const VARIANTS = {
  primary: 'sweep bg-gold text-ink hover:-translate-y-px hover:bg-[#ffc61a] hover:shadow-glow active:translate-y-0 active:scale-[0.98]',
  secondary: 'bg-panel text-navy-900 ring-1 ring-navy-200 hover:-translate-y-px hover:bg-lift hover:ring-navy-300 active:translate-y-0 active:scale-[0.98]',
  ghost: 'text-navy-600 hover:bg-navy-100/70 hover:text-navy-900',
  danger: 'bg-panel text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50',
  soft: 'bg-brand-50 text-brand-700 ring-1 ring-brand-100 hover:bg-brand-100',
};
const SIZES = {
  sm: 'h-8 px-3 text-sm gap-1.5 rounded-sm',
  md: 'h-10 px-4 text-sm gap-2 rounded-sm',
  lg: 'h-12 px-6 text-[15px] gap-2 rounded-sm',
  icon: 'h-9 w-9 rounded-md justify-center',
};

/** A button, or a link styled as one when `to` is given (never a button inside a link). */
export function Button({ variant = 'primary', size = 'md', loading, icon: Icon, children, className, disabled, to, ...props }) {
  const cls = cx(
    'inline-flex items-center justify-center font-semibold transition-[background-color,box-shadow,color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-stadium disabled:pointer-events-none disabled:opacity-50 select-none whitespace-nowrap',
    VARIANTS[variant],
    SIZES[size],
    className
  );
  const content = (
    <>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon ? <Icon className="h-4 w-4 shrink-0" /> : null}
      {children}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button className={cls} disabled={disabled || loading} {...props}>
      {content}
    </button>
  );
}

export function Card({ className, children, ...props }) {
  return (
    <div className={cx('rounded-lg bg-panel ring-1 ring-navy-100 shadow-card', className)} {...props}>
      {children}
    </div>
  );
}

export function Badge({ className, children, icon: Icon }) {
  return (
    <span className={cx('inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ring-1 ring-inset', className || 'bg-navy-50 text-navy-700 ring-navy-200')}>
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </span>
  );
}

/**
 * Page title as a broadcast caption: condensed caps with a gold tab on the cut edge.
 * `eyebrow` is metadata (a date, a step); it reads after the title, never above it.
 */
export function PageHeader({ title, description, actions, eyebrow }) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-stretch gap-3">
          <span aria-hidden className="w-2 shrink-0 -skew-x-12 bg-gold" />
          <h1 className="caps font-display text-3xl font-extrabold leading-none text-navy-900 sm:text-[40px]">{title}</h1>
        </div>
        {(eyebrow || description) && (
          <div className="mt-3 max-w-2xl space-y-1 pl-[22px]">
            {eyebrow && <div className="caps text-xs font-bold text-brand-600">{eyebrow}</div>}
            {description && <div className="text-[15px] text-navy-500">{description}</div>}
          </div>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Label({ children, htmlFor, hint }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-navy-800">
      <span>{children}</span>
      {hint && <span className="text-xs font-normal text-navy-400">{hint}</span>}
    </label>
  );
}

const fieldCls =
  'w-full rounded-md border-0 bg-navy-50 px-3.5 py-2.5 text-[15px] text-navy-900 ring-1 ring-navy-200 transition focus:outline-none focus:ring-2 focus:ring-gold';

export const Input = forwardRef(function Input(props, ref) {
  return <input ref={ref} {...props} className={cx(fieldCls, 'h-11', props.className)} />;
});
export const Textarea = forwardRef(function Textarea(props, ref) {
  return <textarea ref={ref} {...props} className={cx(fieldCls, 'resize-y leading-relaxed', props.className)} />;
});

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card className="relative flex flex-col items-center overflow-hidden px-6 py-16 text-center">
      <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-navy-100" viewBox="0 0 400 60" preserveAspectRatio="none">
        <path d="M120 60 L170 0 L230 0 L280 60 Z" fill="currentColor" opacity="0.5" />
        <path d="M165 14 H235 M160 46 H240" stroke="#f5f7fb" strokeOpacity="0.12" strokeWidth="1.5" />
      </svg>
      <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-md bg-navy-50 ring-1 ring-navy-200">
        <Icon className="h-6 w-6 text-gold" />
      </div>
      <h3 className="caps relative font-display text-xl font-extrabold text-navy-900">{title}</h3>
      {description && <p className="relative mt-1.5 max-w-md text-sm text-navy-500">{description}</p>}
      {action && <div className="relative mt-6">{action}</div>}
    </Card>
  );
}

/** Reveals its content as it scrolls into view. Visible by default if observers are unavailable. */
export function Reveal({ as: Tag = 'div', delay = 0, className, children, ...props }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return; // already on screen: never hide it
    setShown(false);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-shown={shown} className={cx('reveal', className)} style={{ '--reveal-delay': `${delay}ms` }} {...props}>
      {children}
    </Tag>
  );
}

/** Counts a number up from zero when it first renders. Non-numeric values render as given. */
export function CountUp({ value, duration = 900, suffix = '' }) {
  const target = Number(value);
  const [n, setN] = useState(Number.isFinite(target) ? 0 : value);
  useEffect(() => {
    if (!Number.isFinite(target)) return setN(value);
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setN(target);
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, value, duration]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

/** Broadcast progress strip: a gold fill on a dark track, filling in from zero on first render. */
export function ProgressBar({ value, className }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const v = mounted ? Math.max(0, Math.min(100, value || 0)) : 0;
  return (
    <div className={cx('h-2 w-full overflow-hidden rounded-sm bg-navy-100', className)} role="progressbar" aria-valuenow={Math.round(Math.max(0, Math.min(100, value || 0)))} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full bg-gold transition-[width] duration-700 ease-out" style={{ width: `${v}%`, clipPath: v > 0 && v < 100 ? 'polygon(0 0, 100% 0, calc(100% - 4px) 100%, 0 100%)' : undefined }} />
    </div>
  );
}

const verdictTone = (pct) => (pct >= 0.75 ? ['#3fa34d', 'Strong'] : pct >= 0.5 ? ['#f5b700', 'Solid'] : pct >= 0.3 ? ['#ff9a3d', 'Building'] : ['#e23b3b', 'Rework']);

/** Score as a scoreboard panel: a big condensed numeral over ten segments. */
export function ScoreRing({ value, max = 10, size = 96, label }) {
  const pct = Math.max(0, Math.min(1, value / max));
  const [color] = verdictTone(pct);
  const lit = Math.round(pct * 10);
  const big = size >= 120;
  return (
    <div className="inline-flex flex-col items-center" style={{ minWidth: size }}>
      {label && <div className="caps text-[11px] font-bold text-navy-500">{label}</div>}
      <div className={cx('font-display font-extrabold leading-none text-navy-900', big ? 'text-7xl' : 'text-5xl')} style={{ fontStretch: '70%' }}>
        {Number.isInteger(value) ? value : value.toFixed(1)}
        <span className={cx('font-bold text-navy-400', big ? 'text-2xl' : 'text-lg')}>/{max}</span>
      </div>
      <div className="mt-2 flex gap-[3px]" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="h-2.5 w-2 -skew-x-12 animate-stamp"
            style={{ background: i < lit ? color : '#1c2a55', animationDelay: `${i * 40}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cx('animate-shimmer rounded bg-[linear-gradient(90deg,#16244f_0%,#22356a_50%,#16244f_100%)] bg-[length:800px_100%]', className)} />;
}

export function Alert({ tone = 'info', title, children, action }) {
  const tones = {
    info: ['bg-sky-50 ring-sky-200 text-sky-900', Info, 'text-sky-500'],
    warn: ['bg-amber-50 ring-amber-200 text-amber-900', AlertTriangle, 'text-amber-500'],
    error: ['bg-rose-50 ring-rose-200 text-rose-900', AlertTriangle, 'text-rose-500'],
    success: ['bg-emerald-50 ring-emerald-200 text-emerald-900', CheckCircle2, 'text-emerald-500'],
  };
  const [cls, Icon, iconCls] = tones[tone];
  return (
    <div className={cx('flex items-start gap-3 rounded-md px-4 py-3 text-sm ring-1', cls)} role={tone === 'error' ? 'alert' : undefined}>
      <Icon className={cx('mt-0.5 h-4 w-4 shrink-0', iconCls)} />
      <div className="min-w-0 flex-1">
        {title && <div className="font-semibold">{title}</div>}
        {children && <div className="opacity-90">{children}</div>}
      </div>
      {action}
    </div>
  );
}

/** Toasts read as broadcast lower thirds sliding in on their cut edge. */
export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex animate-stamp items-stretch shadow-lift">
          <span className={cx('w-2 shrink-0 -skew-x-12', t.tone === 'error' ? 'bg-ball' : 'bg-gold')} />
          <div className="flex flex-1 items-center gap-2.5 bg-crease px-4 py-3 text-sm font-semibold text-ink">
            {t.tone === 'error' ? <AlertTriangle className="h-4 w-4 text-ball" /> : <CheckCircle2 className="h-4 w-4 text-pitch-deep" />}
            {t.message}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Chip({ active, onClick, children, icon: Icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-semibold ring-1 transition-[background-color,color,box-shadow] duration-150',
        active ? 'bg-crease text-ink ring-crease' : 'bg-navy-50 text-navy-600 ring-navy-200 hover:bg-lift hover:text-navy-900'
      )}
    >
      {Icon && <Icon className={cx('h-4 w-4', active ? 'text-ink' : 'text-navy-400')} />}
      {children}
    </button>
  );
}

/** Mark: three stumps and bails, with the tracked ball arriving from the left. */
export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="6" fill="#f5b700" />
      <path d="M3 25 C 9 25, 13 12, 17.5 9.5" fill="none" stroke="#e23b3b" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.1 3.6" />
      <circle cx="17.6" cy="9.6" r="2.4" fill="#e23b3b" />
      <path d="M19 8.5h9" stroke="#0a1430" strokeWidth="2" strokeLinecap="round" />
      <path d="M20.5 11v15M23.5 11v15M26.5 11v15" stroke="#0a1430" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, compact }) {
  return (
    <div className={cx('flex items-center gap-2.5', className)}>
      <LogoMark />
      {!compact && (
        <span className="caps whitespace-nowrap font-display text-[17px] font-extrabold leading-none text-navy-900 sm:text-[19px]">
          InterviewPrep <span className="text-gold">AI</span>
        </span>
      )}
    </div>
  );
}

/** Renders text, highlighting [ADD: ...] placeholders the user must personalize. */
export function RichAnswer({ text, className }) {
  const parts = String(text || '').split(/(\[ADD:[^\]]*\])/g);
  return (
    <p className={cx('whitespace-pre-line leading-relaxed', className)}>
      {parts.map((p, i) =>
        p.startsWith('[ADD:') ? (
          <mark key={i} className="inline rounded-sm bg-gold/15 px-1 py-0.5 text-[0.95em] font-semibold text-brand-700 ring-1 ring-inset ring-gold/40 [box-decoration-break:clone]">
            <PencilLine className="mr-1 inline h-3 w-3 -translate-y-px" aria-hidden />
            {p.slice(1, -1).replace(/^ADD:\s*/, '')}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </p>
  );
}
