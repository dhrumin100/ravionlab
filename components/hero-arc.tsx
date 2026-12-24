'use client';

import { useEffect, useRef, useState } from 'react';

/* The arc is the horizon of a turning globe, and the globe is the visitor's business. On the left a
   few parts drift loose. Under the light at the peak (the Ravion Lab dot) they settle and a clean
   grid of light builds itself, with one low chain of links across it. Keep it sparse and unnamed.
   Units: the globe has radius 1 and turns around the z axis, which points at the visitor. */

type P3 = [number, number, number];

const DEG = Math.PI / 180;
const STEP = 3 * DEG; // between grid lines
const ROWS = 11;
const FIRST_ROW = -0.5 * DEG;
const HUB_EVERY = 3; // one linked point on every third column
const HUB_ROWS = [3, 6, 2, 5];
const SPEED = 1.7 * DEG;
const PEAK = 0.27; // height of the lit point in the canvas

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v: number) => { const u = clamp(v); return u * u * (3 - 2 * u); };
/* A fixed pseudo-random value from -1 to 1. */
const rand = (a: number, b: number) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};
const surface = (turn: number, lat: number, r = 1): P3 => [r * Math.cos(lat) * Math.sin(turn), r * Math.cos(lat) * Math.cos(turn), r * Math.sin(lat)];

export default function HeroArc() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(6);
  const [moving, setMoving] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMoving(!still.matches);
    update();
    still.addEventListener('change', update);
    return () => still.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    const aim = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };

    const draw = (time: number) => {
      const small = w < 700;
      const zoom = w * (small ? 2.7 : 1.45);
      const cam: P3 = [look.x * 0.05, 1.13 + look.y * 0.02, 1.6];
      const dist = Math.hypot(...cam);

      // The horizon: the circle where sight lines just touch the globe.
      const n = cam.map((v) => v / dist) as P3;
      const flat = Math.hypot(n[0], n[2]);
      const e1: P3 = [n[2] / flat, 0, -n[0] / flat];
      const e2: P3 = [n[1] * e1[2], n[2] * e1[0] - n[0] * e1[2], -n[1] * e1[0]];
      const edge = (a: number, lift = 1): P3 => {
        const r = Math.sqrt(1 - 1 / dist ** 2) * lift;
        return [0, 1, 2].map((i) => n[i] / dist + r * (Math.cos(a) * e1[i] + Math.sin(a) * e2[i])) as P3;
      };
      const flatten = ([x, y, z]: P3) => ({ x: ((x - cam[0]) * zoom) / (cam[2] - z), y: ((cam[1] - y) * zoom) / (cam[2] - z), s: 1.6 / (cam[2] - z) });
      const top = flatten(edge(Math.PI / 2));
      const at = (p: P3) => { const q = flatten(p); return { x: w / 2 + q.x - top.x, y: h * PEAK + q.y - top.y, s: q.s }; };
      const light = { x: w / 2, y: h * PEAK };
      const seen = (p: P3) => p[0] * cam[0] + p[1] * cam[1] + p[2] * cam[2] > 1;

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';

      const across = (lift: number) => {
        ctx.beginPath();
        for (let a = 20; a <= 160; a += 2) {
          const p = at(edge(a * DEG, lift));
          if (a === 20) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
      };
      const side = (color: string, alpha: number) => {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        [[0.02, 0], [0.5, alpha], [0.98, 0]].forEach(([at, a]) => g.addColorStop(at, `rgba(${color},${a})`));
        return g;
      };

      // Glow on the ground, strongest under the light.
      ctx.save();
      across(1);
      ctx.lineTo(0, h);
      ctx.lineTo(w, h);
      ctx.clip();
      ctx.translate(light.x, light.y);
      ctx.scale(1, small ? 0.75 : 0.42);
      const reach = Math.min(w * 0.62, 780);
      const ground = ctx.createRadialGradient(0, 0, 0, 0, 0, reach);
      ground.addColorStop(0, 'rgba(155,28,49,.62)');
      ground.addColorStop(0.45, 'rgba(105,20,38,.36)');
      ground.addColorStop(1, 'rgba(67,14,26,0)');
      ctx.fillStyle = ground;
      ctx.fillRect(-w, -h * 3, w * 2, h * 8);
      ctx.restore();

      // How settled something is: 0 on the left of the light, 1 on the right.
      const order = (turn: number) => smooth((turn / DEG + 1) / 6);
      const spin = time * SPEED;
      const spread = small ? 24 * DEG : 34 * DEG;
      const from = Math.floor((-spread - spin) / STEP);
      const to = Math.ceil((spread - spin) / STEP);

      const place = (k: number, row: number, wild = 1) => {
        const turn = k * STEP + spin;
        const o = order(turn);
        const loose = (1 - o) * wild;
        const p = surface(
          turn + loose * STEP * (rand(k, row) * 1.5 + 0.35 * Math.sin(time * 0.5 + row * 2 + k)),
          FIRST_ROW + row * STEP + loose * STEP * (rand(k + 50, row) * 1.4 + 0.35 * Math.cos(time * 0.4 + k * 3 + row)),
          1 + loose * (0.012 + 0.02 * (rand(k, row + 50) + 1)),
        );
        return { ...at(p), o, turn, on: seen(p) };
      };

      const grid = new Map<string, ReturnType<typeof place>>();
      for (let k = from; k <= to; k++) for (let r = 0; r < ROWS; r++) grid.set(`${k},${r}`, place(k, r));
      // Everything in a column settles together, so each column is one line path and one dot path.
      for (let k = from; k <= to; k++) {
        const turn = k * STEP + spin;
        const o = order(turn);
        const joined = clamp((o - 0.5) * 2);
        if (joined > 0) {
          ctx.strokeStyle = `rgba(237,180,189,${joined * (0.2 + 0.3 * Math.exp(-((turn / DEG - 5) ** 2) / 40))})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let r = 0; r < ROWS; r++) {
            const p = grid.get(`${k},${r}`)!;
            for (const q of [grid.get(`${k + 1},${r}`), grid.get(`${k},${r + 1}`)]) {
              if (!p.on || !q?.on) continue;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
            }
          }
          ctx.stroke();
        }
        const near = Math.exp(-((turn / DEG - 2) ** 2) / 10);
        ctx.fillStyle = `rgba(${o > 0.5 ? '255,226,230' : '222,160,170'},${clamp(0.56 + near * 0.4)})`;
        ctx.beginPath();
        for (let r = 0; r < ROWS; r++) {
          const p = grid.get(`${k},${r}`)!;
          // Only a few parts show while loose. The rest appear as the grid forms.
          const shown = rand(k + 11, r) > 0.35 ? 1 : smooth(o * 1.6 - 0.3);
          if (!p.on || shown <= 0) continue;
          const size = (small ? 0.9 : 1.15) * p.s * (1 + near * 0.5 + (1 - o) * 0.5) * shown;
          ctx.moveTo(p.x + size, p.y);
          ctx.arc(p.x, p.y, size, 0, 7);
        }
        ctx.fill();
      }

      // The three arcs: an orbit above, the horizon, and one line on the ground.
      ctx.lineWidth = 1;
      ctx.strokeStyle = side('217,138,150', 0.2);
      across(1.035);
      ctx.stroke();
      ctx.strokeStyle = side('255,214,220', 0.85);
      ctx.lineWidth = 1.4;
      across(1);
      ctx.stroke();

      // One chain of linked points. Each link stays low and reaches only the next point.
      const hubs: { k: number; row: number; p: ReturnType<typeof place> }[] = [];
      for (let i = Math.floor(from / HUB_EVERY); i <= Math.ceil(to / HUB_EVERY) + 1; i++) {
        const row = HUB_ROWS[((i % HUB_ROWS.length) + HUB_ROWS.length) % HUB_ROWS.length];
        hubs.push({ k: i * HUB_EVERY, row, p: place(i * HUB_EVERY, row, 0.8) });
      }
      hubs.slice(0, -1).forEach((a, i) => {
        const b = hubs[i + 1];
        // The newer point is on the left. The link grows back to it from the one already in place.
        const grown = smooth((a.p.turn / DEG - 3) / 4);
        if (grown <= 0) return;
        const link = (u: number) => at(surface(
          (a.k + (b.k - a.k) * u) * STEP + spin,
          FIRST_ROW + (a.row + (b.row - a.row) * u) * STEP,
          1 + 0.016 * Math.sin(Math.PI * u),
        ));
        ctx.strokeStyle = 'rgba(255,220,226,.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let n = 0; n <= 20; n++) {
          const p = link(1 - (n / 20) * grown);
          if (n) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
        }
        ctx.stroke();
        if (grown < 1) return;
        const p = link((time * 0.26 + Math.abs(rand(a.k, 4))) % 1);
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, 7);
        ctx.fill();
      });
      for (const { p } of hubs) {
        if (!p.on) continue;
        const size = (small ? 3 : 3.8) * p.s;
        ctx.fillStyle = `rgba(214,56,84,${0.36 * p.o})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 2.5, 0, 7);
        ctx.fill();
        ctx.fillStyle = p.o > 0.5 ? '#FFF6F7' : '#1C0C11';
        ctx.strokeStyle = `rgba(217,138,150,${1 - p.o})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, 7);
        ctx.fill();
        ctx.stroke();
      }

      // The light at the peak.
      const pulse = 1 + 0.12 * Math.sin(time * 1.6);
      const halo = ctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, 74 * pulse);
      halo.addColorStop(0, 'rgba(226,70,96,.6)');
      halo.addColorStop(0.35, 'rgba(194,43,68,.24)');
      halo.addColorStop(1, 'rgba(194,43,68,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(light.x - 90, light.y - 90, 180, 180);
      for (const [r, color] of [[14 * pulse, 'rgba(155,28,49,.45)'], [7, '#C22B44'], [3.4, '#FFF1F3']] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(light.x, light.y, r, 0, 7);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      // Cap the step so a stalled tab resumes where it stopped.
      clock.current += last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      look.x += (aim.x - look.x) * 0.05;
      look.y += (aim.y - look.y) * 0.05;
      draw(clock.current);
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(clock.current);
    });
    resize.observe(el);

    // The view leans a little with the mouse, which is what makes the depth readable.
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    window.addEventListener('pointermove', lean, { passive: true });

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting && moving && !paused) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    return () => {
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', lean);
      cancelAnimationFrame(frame);
    };
  }, [moving, paused]);

  return (
    <div className="arc">
      <p className="sr">
        A turning globe stands for your business. Its scattered parts pass under one light, line up and join into a
        single connected network.
      </p>
      <canvas ref={canvas} aria-hidden="true" />
      {moving && (
        <button type="button" className="arc-pause" aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={paused ? 'M8 5v14l11-7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z'} /></svg>
        </button>
      )}
    </div>
  );
}
