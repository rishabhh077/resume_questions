import { useEffect, useRef, useState } from 'react';
import { cx } from './ui';

/*
 * The signature: a cloud of lavender light inside a wireframe box that takes
 * the form of each step, from the resume page to the question to the answer.
 *
 * Plain 2D canvas, additive sprites, one requestAnimationFrame loop. The loop
 * stops when the stage is off-screen or the tab is hidden, and reduced motion
 * gets the settled frame with no drift.
 */

const SHAPES = ['cloud', 'resume', 'focus', 'question', 'answer', 'check'];
export { SHAPES };

// ---------------------------------------------------------------- shape targets
const RES = 220; // raster size the shapes are drawn at before sampling

function raster(draw) {
  const c = document.createElement('canvas');
  c.width = c.height = RES;
  const g = c.getContext('2d');
  g.fillStyle = g.strokeStyle = '#fff';
  g.lineCap = g.lineJoin = 'round';
  draw(g);
  const { data } = g.getImageData(0, 0, RES, RES);
  const pts = [];
  for (let y = 0; y < RES; y += 1) for (let x = 0; x < RES; x += 1) if (data[(y * RES + x) * 4 + 3] > 110) pts.push(x, y);
  return pts;
}

const DRAW = {
  // A resume page: a folded corner, a name, a rule, and lines of experience.
  resume(g) {
    const x = 52, y = 18, w = 116, h = 184, f = 22;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + w - f, y);
    g.lineTo(x + w, y + f);
    g.lineTo(x + w, y + h);
    g.lineTo(x, y + h);
    g.closePath();
    g.stroke();
    g.beginPath();
    g.moveTo(x + w - f, y);
    g.lineTo(x + w - f, y + f);
    g.lineTo(x + w, y + f);
    g.stroke();
    g.fillRect(x + 16, y + 20, 56, 10);
    g.fillRect(x + 16, y + 36, 34, 3);
    const rows = [0.84, 0.66, 0.76, 0, 0.88, 0.6, 0.72, 0, 0.8, 0.5];
    rows.forEach((r, i) => r && g.fillRect(x + 16, y + 60 + i * 12, (w - 32) * r, 3));
  },
  // The lines an interviewer will notice: a target over the page.
  focus(g) {
    g.lineWidth = 3;
    [78, 54, 30].forEach((r) => {
      g.beginPath();
      g.arc(110, 110, r, 0, Math.PI * 2);
      g.stroke();
    });
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(110, 10);
    g.lineTo(110, 66);
    g.moveTo(110, 154);
    g.lineTo(110, 210);
    g.moveTo(10, 110);
    g.lineTo(66, 110);
    g.moveTo(154, 110);
    g.lineTo(210, 110);
    g.stroke();
    g.beginPath();
    g.arc(110, 110, 8, 0, Math.PI * 2);
    g.fill();
  },
  question(g) {
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '500 210px "Archivo Variable", Archivo, sans-serif';
    g.fillText('?', 110, 118);
  },
  // A spoken answer: a speech bubble holding three lines.
  answer(g) {
    g.lineWidth = 3;
    const x = 22, y = 40, w = 176, h = 118, r = 14;
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.lineTo(x + 66, y + h);
    g.lineTo(x + 38, y + h + 34);
    g.lineTo(x + 42, y + h);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
    g.stroke();
    [0.82, 0.68, 0.46].forEach((k, i) => g.fillRect(x + 22, y + 30 + i * 26, (w - 44) * k, 6));
  },
  check(g) {
    g.lineWidth = 16;
    g.beginPath();
    g.moveTo(40, 116);
    g.lineTo(92, 166);
    g.lineTo(184, 58);
    g.stroke();
  },
};

// How large each form sits in the box: big enough to own it, clear of the edges.
const SCALE = { resume: 1.16, focus: 1.1, question: 1.32, answer: 1.22, check: 1.24 };

const cache = new Map();

/** n target points for a shape, as [x, y, z] triples in the -1..1 cube. */
function targets(shape, n) {
  const key = `${shape}:${n}`;
  if (cache.has(key)) return cache.get(key);
  const out = new Float32Array(n * 3);
  if (shape === 'cloud' || !DRAW[shape]) {
    // An irregular nebula: three overlapping gaussian lobes.
    const lobes = [
      [-0.22, -0.06, 0.42, 0.3],
      [0.24, 0.04, 0.38, 0.32],
      [0, 0.12, 0.3, 0.22],
    ];
    for (let i = 0; i < n; i++) {
      const [cx0, cy0, sx, sy] = lobes[i % 3];
      const u = Math.sqrt(-2 * Math.log(Math.random() || 1e-6));
      const a = Math.random() * Math.PI * 2;
      out[i * 3] = cx0 + Math.cos(a) * u * sx * 0.8;
      out[i * 3 + 1] = cy0 + Math.sin(a) * u * sy * 0.8;
      out[i * 3 + 2] = (Math.random() - 0.5) * 0.7;
    }
  } else {
    const pts = raster(DRAW[shape]);
    const m = pts.length / 2;
    const k = SCALE[shape] || 1;
    for (let i = 0; i < n; i++) {
      const j = Math.floor(Math.random() * m) * 2;
      out[i * 3] = (((pts[j] + Math.random()) / RES) * 2 - 1) * k;
      out[i * 3 + 1] = (((pts[j + 1] + Math.random()) / RES) * 2 - 1) * k;
      out[i * 3 + 2] = (Math.random() - 0.5) * 0.22;
    }
  }
  cache.set(key, out);
  return out;
}

// ---------------------------------------------------------------- sprites
function sprite(size, stops) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => grd.addColorStop(o, col));
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return c;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return reduced;
}

/**
 * @param shape   one of SHAPES; changing it morphs the particles
 * @param compact smaller box, fewer particles, no dust (for overlays and panels)
 * @param box     draw the wireframe box
 */
export default function ParticleStage({ shape = 'cloud', compact = false, box = true, className, label }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const shapeRef = useRef(shape);
  const reduced = usePrefersReducedMotion();

  // Retarget on shape change: scatter a little, then each particle sets off after its own delay.
  useEffect(() => {
    shapeRef.current = shape;
    const s = stateRef.current;
    if (!s) return;
    s.retarget(shape);
  }, [shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const small = window.innerWidth < 640;
    const N = compact ? (small ? 900 : 1400) : small ? 2000 : 4200;
    const DUST = compact ? 0 : small ? 40 : 90;

    const pos = new Float32Array(N * 3);
    const tgt = new Float32Array(N * 3);
    const speed = new Float32Array(N);
    const wait = new Float32Array(N);
    const kind = new Uint8Array(N); // 0 lavender, 1 white, 2 spark
    const phase = new Float32Array(N);
    const t0 = targets(shapeRef.current, N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = t0[i * 3] + (Math.random() - 0.5) * 0.9;
      pos[i * 3 + 1] = t0[i * 3 + 1] + (Math.random() - 0.5) * 0.9;
      pos[i * 3 + 2] = t0[i * 3 + 2] + (Math.random() - 0.5) * 0.9;
      speed[i] = 0.028 + Math.random() * 0.05;
      const r = Math.random();
      kind[i] = r < 0.045 ? 2 : r < 0.21 ? 1 : 0;
      phase[i] = Math.random() * Math.PI * 2;
    }
    tgt.set(t0);
    const dust = Array.from({ length: DUST }, () => [Math.random(), Math.random(), 0.3 + Math.random() * 0.7, Math.random() * Math.PI * 2]);

    const spr = [
      sprite(16, [[0, 'rgba(222,204,255,1)'], [0.3, 'rgba(184,150,255,0.7)'], [1, 'rgba(150,110,255,0)']]),
      sprite(16, [[0, 'rgba(255,255,255,0.95)'], [0.4, 'rgba(235,228,255,0.45)'], [1, 'rgba(235,228,255,0)']]),
      sprite(48, [[0, 'rgba(255,255,255,1)'], [0.12, 'rgba(255,255,255,0.9)'], [0.3, 'rgba(220,205,255,0.28)'], [1, 'rgba(200,180,255,0)']]),
    ];

    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
    };
    resize();

    let lastChange = performance.now();
    const retarget = (name) => {
      const t = targets(name, N);
      // Shuffle the assignment a little so particles cross the box rather than slide.
      for (let i = 0; i < N; i++) {
        const j = (i * 7919 + Math.floor(Math.random() * 40)) % N;
        tgt[i * 3] = t[j * 3];
        tgt[i * 3 + 1] = t[j * 3 + 1];
        tgt[i * 3 + 2] = t[j * 3 + 2];
        wait[i] = Math.random() * 420;
        pos[i * 3] += (Math.random() - 0.5) * 0.12;
        pos[i * 3 + 1] += (Math.random() - 0.5) * 0.12;
      }
      lastChange = performance.now();
      if (reducedRef.reduced) {
        pos.set(tgt);
        draw(performance.now(), false);
      }
    };
    const reducedRef = { reduced };
    stateRef.current = { retarget };

    // The pointer parts the light: particles near it are pushed aside and brighten.
    const pointer = { x: 0, y: 0, on: false, k: 0 };
    const RAD = compact ? 0 : small ? 70 : 96;
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
    };
    const onLeave = () => (pointer.on = false);
    if (RAD) {
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerleave', onLeave);
    }

    // Box geometry in model space.
    const BX = 1.12, BY = 1.12, BZ = 0.62;
    const project = (x, y, z, cy, sy, cp, sp, R, cxs, cys) => {
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;
      const y1 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const s = 3.2 / (3.2 + z2);
      return [cxs + x1 * s * R, cys + y1 * s * R, s, z2];
    };

    // Easing is per elapsed time, not per frame, so a throttled or slow frame rate still settles the form.
    let lastFrame = 0;
    const draw = (now, moving) => {
      const t = now * 0.001;
      const dt = lastFrame ? Math.min(1000, now - lastFrame) / 16.67 : 1;
      lastFrame = now;
      const yaw = moving ? Math.sin(t * 0.22) * (compact ? 0.28 : 0.42) : -0.18;
      const tilt = -0.1 + (moving ? Math.sin(t * 0.17) * 0.04 : 0);
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(tilt), sp = Math.sin(tilt);
      const R = Math.min(w, h) * (compact ? 0.4 : 0.36);
      const cxs = w / 2, cys = h / 2;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Dust drifting across the whole stage.
      if (DUST) {
        ctx.globalCompositeOperation = 'lighter';
        for (const d of dust) {
          const x = ((d[0] + (moving ? t * 0.004 * d[2] : 0)) % 1) * w;
          const y = (d[1] + (moving ? Math.sin(t * 0.3 + d[3]) * 0.004 : 0)) * h;
          const s = 1.2 + d[2] * 1.6;
          ctx.globalAlpha = 0.16 + d[2] * 0.22;
          ctx.drawImage(spr[1], x - s, y - s, s * 2, s * 2);
        }
      }

      // Wireframe box: grid on the back wall and floor, then the edges.
      if (box) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1;
        const P = (x, y, z) => project(x, y, z, cy, sy, cp, sp, R, cxs, cys);
        const line = (a, b, alpha) => {
          const p = P(...a), q = P(...b);
          ctx.strokeStyle = `rgba(226,230,238,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
          ctx.stroke();
        };
        const G = compact ? 6 : 10;
        for (let i = 0; i <= G; i++) {
          const k = -1 + (2 * i) / G;
          line([k * BX, -BY, -BZ], [k * BX, BY, -BZ], 0.07);
          line([-BX, k * BY, -BZ], [BX, k * BY, -BZ], 0.07);
          line([k * BX, BY, -BZ], [k * BX, BY, BZ], 0.06);
        }
        for (let i = 0; i <= 4; i++) {
          const k = -BZ + (2 * BZ * i) / 4;
          line([-BX, BY, k], [BX, BY, k], 0.06);
          line([-BX, -BY, k], [-BX, BY, k], 0.045);
          line([BX, -BY, k], [BX, BY, k], 0.045);
        }
        const edges = [
          [[-BX, -BY, BZ], [BX, -BY, BZ]],
          [[-BX, BY, BZ], [BX, BY, BZ]],
          [[-BX, -BY, BZ], [-BX, BY, BZ]],
          [[BX, -BY, BZ], [BX, BY, BZ]],
          [[-BX, -BY, -BZ], [-BX, -BY, BZ]],
          [[BX, -BY, -BZ], [BX, -BY, BZ]],
        ];
        edges.forEach(([a, b]) => line(a, b, 0.16));
        // The lit top edge, like a beam catching the box.
        const a = P(-BX, -BY, -BZ), b = P(BX, -BY, -BZ);
        const grd = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
        grd.addColorStop(0, 'rgba(201,179,255,0)');
        grd.addColorStop(0.5, 'rgba(201,179,255,0.55)');
        grd.addColorStop(1, 'rgba(201,179,255,0)');
        ctx.strokeStyle = grd;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }

      // Particles.
      pointer.k += ((pointer.on && moving ? 1 : 0) - pointer.k) * Math.min(1, 0.12 * dt);
      const push = pointer.k > 0.01 && RAD;
      const R2 = RAD * RAD;
      ctx.globalCompositeOperation = 'lighter';
      const since = now - lastChange;
      const base = compact ? 1.7 : small ? 1.8 : 2.1;
      for (let i = 0; i < N; i++) {
        const o = i * 3;
        if (moving && since > wait[i]) {
          const k = 1 - Math.pow(1 - speed[i], dt);
          pos[o] += (tgt[o] - pos[o]) * k;
          pos[o + 1] += (tgt[o + 1] - pos[o + 1]) * k;
          pos[o + 2] += (tgt[o + 2] - pos[o + 2]) * k;
        }
        const wob = moving ? 0.006 : 0;
        const x = pos[o] + Math.sin(t * 1.3 + phase[i]) * wob;
        const y = pos[o + 1] + Math.cos(t * 1.1 + phase[i]) * wob;
        let [px, py, s, z] = project(x, y, pos[o + 2], cy, sy, cp, sp, R, cxs, cys);
        let depth = Math.max(0.25, Math.min(1, 0.75 - z * 0.6));
        if (push) {
          const dx = px - pointer.x, dy = py - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const d = Math.sqrt(d2) || 1;
            const f = 1 - d / RAD;
            const p = f * f * 30 * pointer.k;
            px += (dx / d) * p;
            py += (dy / d) * p;
            depth = Math.min(1, depth + f * 0.5 * pointer.k);
          }
        }
        if (kind[i] === 2) {
          const twinkle = moving ? 0.65 + 0.35 * Math.sin(t * 2.4 + phase[i]) : 1;
          const sz = (compact ? 7 : 10) * s * twinkle;
          ctx.globalAlpha = 0.85 * depth;
          ctx.drawImage(spr[2], px - sz, py - sz, sz * 2, sz * 2);
        } else {
          const sz = base * s * (kind[i] === 1 ? 1 : 1.25);
          ctx.globalAlpha = (kind[i] === 1 ? 0.7 : 0.82) * depth;
          ctx.drawImage(spr[kind[i]], px - sz, py - sz, sz * 2, sz * 2);
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    let raf = 0;
    let visible = true;
    const loop = (now) => {
      draw(now, true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || reduced || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      lastFrame = 0;
    };

    if (reduced) {
      pos.set(tgt);
      draw(performance.now(), false);
    } else start();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw(performance.now(), false);
    });
    ro.observe(canvas);
    // The question mark is drawn from the web font: rebuild it once fonts are in.
    document.fonts?.ready.then(() => {
      for (const k of cache.keys()) if (k.startsWith('question')) cache.delete(k);
      if (shapeRef.current === 'question') retarget('question');
    });

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      stateRef.current = null;
    };
  }, [compact, box, reduced]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className={cx('block h-full w-full', className)} />;
}

/** Steps through `length` items every `ms` while `enabled`. */
export function useCycle(length, ms = 4200, enabled = true) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!enabled || length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % length);
    }, ms);
    return () => clearInterval(id);
  }, [length, ms, enabled]);
  return [i, setI];
}
