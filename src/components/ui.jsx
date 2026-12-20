import { forwardRef, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertTriangle, Info, PencilLine } from 'lucide-react';
import { useApp } from '../context/AppContext';

const cx = (...c) => c.filter(Boolean).join(' ');
export { cx };

// Solid white for the next action, outlined smoke beside it: the studio's two buttons.
const VARIANTS = {
  primary: 'bg-chalk text-ink hover:bg-white hover:shadow-glow active:scale-[0.98]',
  secondary: 'bg-white/[0.03] text-navy-900 ring-1 ring-inset ring-white/25 hover:bg-white/[0.09] hover:ring-white/45 active:scale-[0.98]',
  ghost: 'text-navy-600 hover:bg-white/[0.06] hover:text-navy-900',
  danger: 'bg-white/[0.02] text-flare ring-1 ring-inset ring-flare/35 hover:bg-flare/[0.08]',
  soft: 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200 hover:bg-brand-100',
};
const SIZES = {
  sm: 'h-8 px-3 text-[13px] gap-1.5 rounded-sm',
  md: 'h-10 px-4 text-sm gap-2 rounded-sm',
  lg: 'h-12 px-6 text-[15px] gap-2 rounded-sm',
  icon: 'h-9 w-9 rounded-sm justify-center',
};

/** A button, or a link styled as one when `to` is given (never a button inside a link). */
export function Button({ variant = 'primary', size = 'md', loading, icon: Icon, children, className, disabled, to, ...props }) {
  const cls = cx(
    'inline-flex items-center justify-center font-medium transition-[background-color,box-shadow,color,transform] duration-200 focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-lumen focus-visible:ring-offset-2 focus-visible:ring-offset-ground disabled:pointer-events-none disabled:opacity-50 select-none whitespace-nowrap',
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

const trackPointer = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export function Card({ className, children, onPointerMove, onPointerDown, ...props }) {
  return (
    <div
      className={cx('spot rounded-lg bg-panel/90 ring-1 ring-white/[0.07] shadow-card', className)}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse') trackPointer(e);
        onPointerMove?.(e);
      }}
      onPointerDown={(e) => {
        // Touch has no hover: light the card where it is tapped.
        if (e.pointerType !== 'mouse') trackPointer(e);
        onPointerDown?.(e);
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function Badge({ className, children, icon: Icon }) {
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-xs font-medium ring-1 ring-inset', className || 'bg-black/30 text-navy-700 ring-white/15')}>
      {Icon && <Icon className="h-3 w-3 text-lumen" strokeWidth={2} />}
      {children}
    </span>
  );
}

/**
 * Page title in the studio voice: thin, wide caps. `eyebrow` is metadata
 * (a date, a step); it reads after the title, never above it.
 */
export function PageHeader({ title, description, actions, eyebrow }) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="caps font-display text-[28px] leading-[1.02] text-navy-900 text-balance sm:text-[40px]">{title}</h1>
        {(eyebrow || description) && (
          <div className="mt-3 max-w-2xl space-y-1.5">
            {eyebrow && <div className="caps text-[11px] text-brand-600">{eyebrow}</div>}
            {description && <div className="text-[15px] leading-relaxed text-navy-500">{description}</div>}
          </div>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Label({ children, htmlFor, hint }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-navy-800">
      <span>{children}</span>
      {hint && <span className="text-xs font-normal text-navy-400">{hint}</span>}
    </label>
  );
}

const fieldCls =
  'w-full rounded-sm border-0 bg-black/30 px-3.5 py-2.5 text-[15px] text-navy-900 ring-1 ring-inset ring-white/[0.14] transition hover:ring-white/25 focus:outline-none focus:ring-[1.5px] focus:ring-lumen';

export const Input = forwardRef(function Input(props, ref) {
  return <input ref={ref} {...props} className={cx(fieldCls, 'h-11', props.className)} />;
});
export const Textarea = forwardRef(function Textarea(props, ref) {
  return <textarea ref={ref} {...props} className={cx(fieldCls, 'resize-y leading-relaxed', props.className)} />;
});

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card className="relative flex flex-col items-center overflow-hidden px-6 py-16 text-center">
      <WireBox className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-white/[0.07]" />
      <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-sm bg-black/30 ring-1 ring-inset ring-white/15">
        <Icon className="h-6 w-6 text-lumen" strokeWidth={1.5} />
      </div>
      <h3 className="caps relative font-display text-xl text-navy-900">{title}</h3>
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

/** A thin lavender fill on a dark track, filling in from zero on first render. */
export function ProgressBar({ value, className }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const v = mounted ? Math.max(0, Math.min(100, value || 0)) : 0;
  return (
    <div className={cx('h-1 w-full overflow-hidden rounded-full bg-white/[0.08]', className)} role="progressbar" aria-valuenow={Math.round(Math.max(0, Math.min(100, value || 0)))} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-lumen shadow-[0_2px_10px_rgba(201,179,255,0.5)] transition-[width] duration-700 ease-out" style={{ width: `${v}%` }} />
    </div>
  );
}

/** The score scale: mint, sand, ember, flare. Used for scores and nothing else. */
export const SCALE = { strong: '#6fd3a0', solid: '#e2c48c', building: '#ec9a62', rework: '#f0717a' };
const verdictTone = (pct) => (pct >= 0.75 ? [SCALE.strong, 'Strong'] : pct >= 0.5 ? [SCALE.solid, 'Solid'] : pct >= 0.3 ? [SCALE.building, 'Building'] : [SCALE.rework, 'Rework']);

/** Score: a thin wide numeral over ten rising bars. */
export function ScoreRing({ value, max = 10, size = 96, label }) {
  const pct = Math.max(0, Math.min(1, value / max));
  const [color] = verdictTone(pct);
  const lit = Math.round(pct * 10);
  const big = size >= 120;
  return (
    <div className="inline-flex flex-col items-center" style={{ minWidth: size }}>
      {label && <div className="caps text-[11px] text-navy-500">{label}</div>}
      <div className={cx('font-display font-light leading-none text-navy-900', big ? 'text-7xl' : 'text-5xl')} style={{ fontStretch: '112%' }}>
        {Number.isInteger(value) ? value : value.toFixed(1)}
        <span className={cx('font-light text-navy-400', big ? 'text-2xl' : 'text-lg')}>/{max}</span>
      </div>
      <div className="mt-3 flex h-4 items-end gap-[3px]" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="w-[5px] origin-bottom animate-bar-in rounded-[1px]"
            style={{ height: `${6 + i}px`, background: i < lit ? color : 'rgba(255,255,255,0.1)', animationDelay: `${i * 40}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Skeleton({ className }) {
  return <div className={cx('animate-shimmer rounded-sm bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_0%,rgba(201,179,255,0.10)_50%,rgba(255,255,255,0.04)_100%)] bg-[length:800px_100%]', className)} />;
}

export function Alert({ tone = 'info', title, children, action }) {
  const tones = {
    // Smoke for information; the score scale's sand, flare and mint carry warning, error and success.
    info: ['bg-black/30 ring-white/[0.14] text-navy-800', Info, 'text-lumen'],
    warn: ['bg-sand/[0.07] ring-sand/30 text-navy-800', AlertTriangle, 'text-sand'],
    error: ['bg-flare/[0.08] ring-flare/35 text-navy-800', AlertTriangle, 'text-flare'],
    success: ['bg-mint/[0.07] ring-mint/30 text-navy-800', CheckCircle2, 'text-mint'],
  };
  const [cls, Icon, iconCls] = tones[tone];
  return (
    <div className={cx('flex items-start gap-3 rounded-sm px-4 py-3 text-sm ring-1 ring-inset', cls)} role={tone === 'error' ? 'alert' : undefined}>
      <Icon className={cx('mt-0.5 h-4 w-4 shrink-0', iconCls)} />
      <div className="min-w-0 flex-1">
        {title && <div className="font-semibold">{title}</div>}
        {children && <div className="opacity-90">{children}</div>}
      </div>
      {action}
    </div>
  );
}

/** Toasts: smoked caption pills that pull into focus at the bottom of the screen. */
export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:bottom-6 sm:left-6 sm:translate-x-0" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="smoke pointer-events-auto flex animate-focus items-center gap-2.5 rounded-xl px-4 py-3 text-sm text-navy-900 shadow-lift ring-1 ring-inset ring-white/15">
          {t.tone === 'error' ? <AlertTriangle className="h-4 w-4 shrink-0 text-flare" /> : <CheckCircle2 className="h-4 w-4 shrink-0 text-mint" />}
          {t.message}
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
        'inline-flex items-center gap-2 rounded-sm px-3.5 py-2 text-sm font-medium ring-1 ring-inset transition-[background-color,color,box-shadow] duration-200',
        active ? 'bg-chalk text-ink ring-chalk' : 'bg-black/30 text-navy-600 ring-white/[0.14] hover:bg-white/[0.06] hover:text-navy-900 hover:ring-white/25'
      )}
    >
      {Icon && <Icon className={cx('h-4 w-4', active ? 'text-ink' : 'text-navy-400')} strokeWidth={1.75} />}
      {children}
    </button>
  );
}

/** The wireframe box the particles live in, as a line drawing. */
export function WireBox({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="0.6" aria-hidden>
      <path d="M18 14h64v72H18z" />
      <path d="M8 6h84v88H8z" opacity="0.6" />
      <path d="M8 6l10 8M92 6l-10 8M8 94l10-8M92 94l-10-8" opacity="0.6" />
      <path d="M34 14v72M50 14v72M66 14v72M18 32h64M18 50h64M18 68h64" opacity="0.5" />
    </svg>
  );
}

/** Mark: a cream line-drawn mountain under an orange sun, on a deep green tile. */
export function LogoMark({ className = 'h-9 w-9 sm:h-11 sm:w-11' }) {
  return (
    <svg viewBox="0 0 32 32" className={cx('shrink-0', className)} aria-hidden>
      <rect x="1" y="1" width="30" height="30" rx="7.5" fill="#1d3029" stroke="#efeae0" strokeWidth="1.4" />
      <path d="M6.6 22.4 12.9 12.6 16.7 17 19.9 13.4 25.6 22.4" fill="none" stroke="#efeae0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21.2" cy="8.9" r="1.95" fill="#e0682f" />
    </svg>
  );
}

export function Logo({ className, compact }) {
  return (
    <div className={cx('flex items-center gap-3', className)}>
      <LogoMark />
      {!compact && (
        <span className="whitespace-nowrap text-[19px] font-medium leading-none tracking-[-0.01em] text-navy-900 sm:text-[22px]" style={{ fontStretch: '100%' }}>
          InterviewPrep AI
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
          <mark key={i} className="inline rounded-sm bg-lumen/[0.12] px-1 py-0.5 text-[0.95em] font-medium text-brand-700 ring-1 ring-inset ring-lumen/35 [box-decoration-break:clone]">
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
