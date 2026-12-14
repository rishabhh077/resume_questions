import { useEffect, useRef, useState } from "react";
import { FileText, CornerDownRight } from "lucide-react";
import { cx } from "./ui";

/*
 * The signature moment: ball tracking up a pitch seen from behind the bowler.
 * A resume line is "bowled"; the tracked path draws to the stumps and the
 * question it produced fades in underneath. No overlay boxes sit on the pitch.
 *
 * SVG timed with requestAnimationFrame so it can loop, pause off-screen and
 * show its finished frame for reduced motion.
 */

const W = 600;
const H = 520;
// Pitch in perspective: wide at the bowler's end (bottom), narrow at the stumps.
const PITCH = "M150 512 L450 512 L352 64 L248 64 Z";

// Each delivery bends a little differently so repeats never look canned.
const PATHS = [
  { d: "M408 500 C 392 410, 360 320, 336 262 C 322 200, 310 150, 302 98", bounceAt: 0.52 },
  { d: "M196 500 C 230 400, 268 318, 290 266 C 300 206, 302 150, 298 98", bounceAt: 0.53 },
  { d: "M380 500 C 352 420, 322 330, 312 276 C 304 214, 300 154, 306 98", bounceAt: 0.55 },
];

const TRAVEL = 1400;
const HOLD = 4200;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

/** deliveries: [{ source, line, question?, category? }] */
export default function HawkEye({ deliveries, loop = true, compact = false, className, label = "Ball-tracking review" }) {
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const [idx, setIdx] = useState(0);
  // The first delivery mounts finished, so the first paint already tells the story.
  const [t, setT] = useState(1);
  const [holding, setHolding] = useState(true);
  const [ball, setBall] = useState(null);
  const [bounce, setBounce] = useState(null);
  const [visible, setVisible] = useState(true);

  const delivery = deliveries[idx % deliveries.length];
  const geo = PATHS[idx % PATHS.length];
  const arrived = t >= 1;

  // Pause while off-screen or while the tab is hidden.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden), { threshold: 0.15 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Ball position and pitching mark, measured after commit on this delivery's path.
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    const pt = p.getPointAtLength(len * t);
    setBall({ x: pt.x, y: pt.y });
  }, [t, idx]);
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const pt = p.getPointAtLength(p.getTotalLength() * geo.bounceAt);
    setBounce({ x: pt.x, y: pt.y });
  }, [idx, geo.bounceAt]);

  // Deliver, hold, next.
  useEffect(() => {
    if (!loop || deliveries.length < 2) return;
    if (reduced) {
      setT(1);
      const id = setTimeout(() => setIdx((i) => i + 1), 7000);
      return () => clearTimeout(id);
    }
    if (!visible) return;
    if (holding) {
      const id = setTimeout(() => {
        setHolding(false);
        setIdx((i) => i + 1);
      }, 3200);
      return () => clearTimeout(id);
    }
    let raf;
    let next;
    setT(0);
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / TRAVEL);
      // ease-in-out: accelerates off the hand, settles into the stumps
      setT(k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      if (k < 1) raf = requestAnimationFrame(tick);
      else next = setTimeout(() => setIdx((i) => i + 1), HOLD);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(next);
    };
  }, [idx, visible, reduced, holding, loop, deliveries.length]);

  const bounced = t >= geo.bounceAt;

  return (
    <figure ref={wrapRef} className={cx("relative select-none", className)} aria-label={label}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="presentation">
        <defs>
          <clipPath id="pitch-clip">
            <path d={PITCH} />
          </clipPath>
          <linearGradient id="pitch-shade" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#3fa34d" />
            <stop offset="1" stopColor="#2a7436" />
          </linearGradient>
          <linearGradient id="zone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5aa9ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#5aa9ff" stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id="outfield" cx="0.5" cy="0.62" r="0.5">
            <stop offset="0" stopColor="#1d5a2c" stopOpacity="0.9" />
            <stop offset="0.7" stopColor="#123a22" stopOpacity="0.5" />
            <stop offset="1" stopColor="#0a1430" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="300" cy="300" rx="300" ry="250" fill="url(#outfield)" />
        <path d={PITCH} fill="url(#pitch-shade)" />
        <g clipPath="url(#pitch-clip)" opacity="0.18">
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x="0" y={64 + i * 52} width={W} height="26" fill="#0a1430" />
          ))}
        </g>
        {/* In-line corridor: the stumps' width projected down the pitch */}
        <path d="M290 64 L278 512 L322 512 L310 64 Z" fill="#f5f7fb" opacity="0.07" />
        <path d="M232 108 L368 108" stroke="#f5f7fb" strokeWidth="2.5" opacity="0.85" />
        <path d="M168 468 L432 468" stroke="#f5f7fb" strokeWidth="3" opacity="0.85" />
        <path d="M208 452 L392 452" stroke="#f5f7fb" strokeWidth="1.5" opacity="0.4" />

        <rect x="282" y="34" width="36" height="76" fill="url(#zone)" opacity={arrived ? 1 : 0.35} style={{ transition: "opacity .4s" }} />
        <g stroke="#f5f7fb" strokeLinecap="round">
          <path d="M291 42 V100 M300 42 V100 M309 42 V100" strokeWidth="4" />
          <path d="M288 40 H299 M301 40 H312" strokeWidth="3" />
        </g>

        {/* Tracked path */}
        <path ref={pathRef} d={geo.d} fill="none" stroke="#e23b3b" strokeWidth="9" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - t} opacity="0.9" />
        <path d={geo.d} fill="none" stroke="#ffb3b3" strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - t} opacity="0.7" />

        {bounced && bounce && (
          <g>
            <ellipse cx={bounce.x} cy={bounce.y} rx="15" ry="6" fill="#e23b3b" opacity="0.55" />
            <ellipse cx={bounce.x} cy={bounce.y} rx="15" ry="6" fill="none" stroke="#ffd2d2" strokeWidth="1.5" />
          </g>
        )}

        {ball && (
          <g>
            <circle cx={ball.x} cy={ball.y} r={6 + 6 * (1 - t)} fill="#e23b3b" stroke="#ffd2d2" strokeWidth="2" />
            {arrived && <circle cx={ball.x} cy={ball.y} r="10" fill="none" stroke="#ffd2d2" strokeWidth="2" className="pulse-ring" />}
          </g>
        )}
      </svg>

      {/* Caption in the flow under the pitch: the resume line, then the question it became. */}
      <figcaption className={cx("relative", compact ? "mt-2 min-h-[44px]" : "mt-4 min-h-[132px]")}>
        <div key={idx} className="caption-in">
          {delivery.line && (
            <p className={cx("flex items-start gap-2 text-navy-500", compact ? "text-[13px]" : "text-sm")}>
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ball" aria-hidden />
              <span className={compact ? "line-clamp-2" : undefined}>
                {delivery.source && <span className="font-semibold text-navy-700">{delivery.source}: </span>}
                {delivery.line}
              </span>
            </p>
          )}
          {delivery.question && (
            <div
              className="mt-3 flex items-start gap-2 transition-[opacity,transform,filter] duration-500 ease-out"
              style={{ opacity: arrived ? 1 : 0, transform: arrived ? "none" : "translateY(8px)", filter: arrived ? "none" : "blur(4px)" }}
            >
              <CornerDownRight className="mt-1.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <div>
                {delivery.category && <div className="caps text-[11px] font-bold text-gold">{delivery.category}</div>}
                <p className="font-display text-xl font-bold leading-snug text-navy-900 sm:text-2xl" style={{ fontStretch: "88%" }}>
                  {delivery.question}
                </p>
              </div>
            </div>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
