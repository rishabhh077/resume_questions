import { useEffect, useMemo, useRef, useState } from "react";
import { cx } from "./ui";

/*
 * The signature moment: a third-umpire ball-tracking review.
 * A line from the resume is "bowled"; its tracked path is drawn up a pitch seen
 * from behind the bowler, bounces, and arrives at the stumps, where verdict
 * panels stamp in and the resulting question lands as a lower third.
 *
 * Drawn in SVG, timed with requestAnimationFrame so it can loop, pause when
 * off-screen, and fall back to its finished frame for reduced motion.
 */

const W = 600;
const H = 520;
// Pitch in perspective: wide at the bowler's end (bottom), narrow at the stumps.
const PITCH = "M150 512 L450 512 L352 64 L248 64 Z";

// Each delivery bends a little differently so repeats never look canned.
const PATHS = [
  {
    d: "M408 500 C 392 410, 360 320, 336 262 C 322 200, 310 150, 302 98",
    bounceAt: 0.52,
  },
  {
    d: "M196 500 C 230 400, 268 318, 290 266 C 300 206, 302 150, 298 98",
    bounceAt: 0.53,
  },
  {
    d: "M380 500 C 352 420, 322 330, 312 276 C 304 214, 300 154, 306 98",
    bounceAt: 0.55,
  },
];

const PHASE = { travel: 1700, verdict: 380, hold: 3800 };

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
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

/**
 * deliveries: [{ line, source, question, category, verdicts: [[label, value, tone]] }]
 * tone: 'green' | 'red' | 'gold'
 */
export default function HawkEye({
  deliveries,
  loop = true,
  compact = false,
  className,
  label = "Ball-tracking review",
}) {
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(reduced ? 1 : 0); // 0..1 progress of the ball
  const [stage, setStage] = useState(reduced ? 99 : 0); // verdict panels revealed so far (+ lower third)
  const [ball, setBall] = useState(null);
  const [visible, setVisible] = useState(true);

  const delivery = deliveries[idx % deliveries.length];
  const geo = PATHS[idx % PATHS.length];
  const verdicts = delivery.verdicts || [];

  // Pause entirely while off-screen or while the tab is hidden.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting && !document.hidden),
      { threshold: 0.15 },
    );
    io.observe(el);
    const onVis = () =>
      setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Place the ball on the path for the current progress.
  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;
    const len = p.getTotalLength();
    const pt = p.getPointAtLength(len * t);
    setBall({ x: pt.x, y: pt.y });
  }, [t, idx]);

  // One delivery: travel, then stamp verdicts one by one, hold, then the next.
  useEffect(() => {
    if (reduced) {
      setT(1);
      setStage(99);
      if (!loop || deliveries.length < 2) return;
      const id = setTimeout(() => setIdx((i) => i + 1), 7000);
      return () => clearTimeout(id);
    }
    if (!visible) return;
    let raf;
    let timers = [];
    setT(0);
    setStage(0);
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / PHASE.travel);
      // ease-in-out: the delivery accelerates off the hand and settles into the stumps
      setT(k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        const steps = verdicts.length + 1;
        for (let s = 1; s <= steps; s++)
          timers.push(setTimeout(() => setStage(s), s * PHASE.verdict));
        if (loop)
          timers.push(
            setTimeout(
              () => setIdx((i) => i + 1),
              steps * PHASE.verdict + PHASE.hold,
            ),
          );
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [idx, visible, reduced, loop, verdicts.length, deliveries.length]);

  const bounced = t >= geo.bounceAt;
  const bounce = useMemo(() => {
    const p = pathRef.current;
    if (!p) return null;
    const pt = p.getPointAtLength(p.getTotalLength() * geo.bounceAt);
    return { x: pt.x, y: pt.y };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, ball === null]);

  const arrived = t >= 1;
  const toneCls = {
    green: "bg-pitch text-white",
    red: "bg-ball text-white",
    gold: "bg-gold text-ink",
  };

  return (
    <figure
      ref={wrapRef}
      className={cx("relative select-none", className)}
      aria-label={label}
    >
      <figcaption className="sr-only">
        {delivery.line ? `From your resume: ${delivery.line} ` : ""}
        {delivery.question ? `Question: ${delivery.question}` : ""}
      </figcaption>

      <div className="relative">
        {/* The resume line being bowled */}
        {delivery.line && (
          <div
            key={`line-${idx}`}
            className={cx(
              "absolute left-0 z-10 animate-stamp",
              compact ? "max-w-[88%]" : "max-w-[62%]",
              compact ? "bottom-2" : "bottom-[6%]",
            )}
          >
            <div className="flex items-stretch shadow-lift">
              <span className="caps flex items-center whitespace-nowrap bg-ball px-2 text-[11px] font-extrabold text-white">
                Bowled from
              </span>
              <span className={cx("cut-r bg-crease py-1.5 pl-2.5 pr-5 font-semibold leading-snug text-ink", compact ? "line-clamp-2 text-[12px]" : "text-[13px]")}>
                {delivery.source ? (
                  <span className="font-extrabold">{delivery.source}: </span>
                ) : null}
                {delivery.line}
              </span>
            </div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="presentation"
        >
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

          {/* Outfield under the floodlights */}
          <ellipse cx="300" cy="300" rx="300" ry="250" fill="url(#outfield)" />
          {/* Pitch with mowing stripes */}
          <path d={PITCH} fill="url(#pitch-shade)" />
          <g clipPath="url(#pitch-clip)" opacity="0.18">
            {Array.from({ length: 9 }, (_, i) => (
              <rect
                key={i}
                x="0"
                y={64 + i * 52}
                width={W}
                height="26"
                fill="#0a1430"
              />
            ))}
          </g>
          {/* In-line corridor: the stumps' width projected down the pitch */}
          <path
            d="M290 64 L278 512 L322 512 L310 64 Z"
            fill="#f5f7fb"
            opacity="0.07"
          />
          {/* Creases */}
          <path
            d="M232 108 L368 108"
            stroke="#f5f7fb"
            strokeWidth="2.5"
            opacity="0.85"
          />
          <path
            d="M168 468 L432 468"
            stroke="#f5f7fb"
            strokeWidth="3"
            opacity="0.85"
          />
          <path
            d="M208 452 L392 452"
            stroke="#f5f7fb"
            strokeWidth="1.5"
            opacity="0.4"
          />

          {/* Impact zone in front of the stumps */}
          <rect
            x="282"
            y="34"
            width="36"
            height="76"
            fill="url(#zone)"
            opacity={arrived ? 1 : 0.35}
            style={{ transition: "opacity .3s" }}
          />

          {/* Stumps and bails */}
          <g stroke="#f5f7fb" strokeLinecap="round">
            <path d="M291 42 V100 M300 42 V100 M309 42 V100" strokeWidth="4" />
            <path d="M288 40 H299 M301 40 H312" strokeWidth="3" />
          </g>

          {/* Tracked path */}
          <path
            ref={pathRef}
            d={geo.d}
            fill="none"
            stroke="#e23b3b"
            strokeWidth="9"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - t}
            opacity="0.9"
          />
          <path
            d={geo.d}
            fill="none"
            stroke="#ffb3b3"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - t}
            opacity="0.7"
          />

          {/* Pitching mark */}
          {bounced && bounce && (
            <g>
              <ellipse
                cx={bounce.x}
                cy={bounce.y}
                rx="15"
                ry="6"
                fill="#e23b3b"
                opacity="0.55"
              />
              <ellipse
                cx={bounce.x}
                cy={bounce.y}
                rx="15"
                ry="6"
                fill="none"
                stroke="#ffd2d2"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Ball */}
          {ball && (
            <g>
              <circle
                cx={ball.x}
                cy={ball.y}
                r={6 + 6 * (1 - t)}
                fill="#e23b3b"
                stroke="#ffd2d2"
                strokeWidth="2"
              />
              {arrived && (
                <circle
                  cx={ball.x}
                  cy={ball.y}
                  r="10"
                  fill="none"
                  stroke="#ffd2d2"
                  strokeWidth="2"
                  className="pulse-ring"
                />
              )}
            </g>
          )}
        </svg>

        {/* Verdict panels */}
        {verdicts.length > 0 && (
          <div
            className={cx(
              "absolute right-0 z-10 flex w-[58%] sm:w-[46%] flex-col gap-1.5",
              compact ? "top-2" : "top-[8%]",
            )}
          >
            {verdicts.map(([labelText, value, tone], i) =>
              stage > i ? (
                <div
                  key={`${idx}-${labelText}`}
                  className="flex animate-stamp items-stretch shadow-lift"
                >
                  <span className="caps flex flex-1 items-center bg-crease whitespace-nowrap px-2 py-1.5 text-[11px] sm:px-2.5 sm:text-[12px] font-extrabold text-ink">
                    {labelText}
                  </span>
                  <span
                    className={cx(
                      "caps cut-l flex items-center whitespace-nowrap px-2.5 pl-3.5 text-[11px] sm:px-3 sm:pl-4 sm:text-[12px] font-extrabold",
                      toneCls[tone] || toneCls.green,
                    )}
                  >
                    {value}
                  </span>
                </div>
              ) : (
                <div
                  key={`${idx}-${labelText}-ph`}
                  className="h-[30px]"
                  aria-hidden
                />
              ),
            )}
          </div>
        )}
      </div>

      {/* The question lands as a lower third */}
      {delivery.question && !compact && (
        <div className="relative z-20 -mt-3 min-h-[104px]" aria-hidden>
          {stage > verdicts.length && (
            <div key={`q-${idx}`} className="animate-cut-in shadow-lift">
              <div className="caps inline-flex bg-gold px-3 py-1 text-[11px] font-extrabold text-ink">
                {delivery.category || "Your question"}
              </div>
              <div
                className="bg-crease px-4 py-3 font-display text-lg font-bold leading-snug text-ink sm:text-xl"
                style={{ fontStretch: "88%" }}
              >
                {delivery.question}
              </div>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
