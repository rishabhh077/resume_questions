import { useEffect, useRef } from 'react';
import { cx } from './ui';

/*
 * The light room's floor: a field of points rolling as a slow wave, seen in
 * perspective. Draws only while on screen; reduced motion gets one still frame.
 */
export default function DotWave({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 640;
    const STRANDS = small ? 34 : 56;
    const STEP = small ? 7 : 6; // px between points along a strand
    let w = 0, h = 0, dpr = 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };
    resize();

    // A ribbon of strands rising from the lower left, fanning open as it crosses the room.
    const draw = (now) => {
      const t = now * 0.00025;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const amp = Math.min(h * 0.1, 150);
      for (let sIdx = 0; sIdx < STRANDS; sIdx++) {
        const k = sIdx / (STRANDS - 1) - 0.5; // -0.5..0.5 across the ribbon
        const core = 1 - Math.abs(k) * 2; // brightest along the middle
        ctx.fillStyle = `rgba(255,255,255,${0.14 + core * 0.6})`;
        for (let x = -STEP + ((sIdx * 2.7) % STEP); x < w + STEP; x += STEP) {
          const u = x / w;
          const fan = 1.4 + u * 3.2; // strands spread apart to the right
          const base = h * (0.6 - u * 0.22) + Math.sin(u * 3.1 + t * 4) * amp;
          const ripple = Math.sin(u * 9 - t * 6 + k * 3) * amp * 0.18 * (0.4 + core);
          const y = base + k * fan * 62 + ripple;
          if (y < -4 || y > h + 4) continue;
          const sz = 0.9 + core * 0.9 + u * 0.4;
          ctx.fillRect(x, y, sz, sz);
        }
      }
    };

    let raf = 0;
    let visible = false;
    const loop = (now) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || reduced || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    draw(performance.now());

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw(performance.now());
    });
    ro.observe(canvas);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cx('block', className)} />;
}
