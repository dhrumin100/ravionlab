'use client';

/* =====================================================================
   HERO · TRACE
   The hero box is ruled into lanes (your tools) and rows (the steps of
   one workflow: a new customer signs up).
   1. Trace  · the work hops tool to tool, stopping at every step.
               Each step gets a verdict as we pass: leave, process,
               connect, script, agent. Only one step is an agent (red).
   2. Run    · the same work runs straight through. It stops once, at
               the agent, where a person ticks the approval box.
   Red only ever means "agent". The SVG is rebuilt at the box's pixel
   size, so lines are crisp and text stays at its real size. 12 s loop.
   ===================================================================== */

import { useEffect, useRef } from 'react';
import { clamp, easeInOut, easeOut, runLoop } from '@/lib/motion';

const LANES = ['Mail', 'CRM', 'Billing', 'Docs', 'Chat'];
const STEPS = [
  { lane: 1, name: 'Deal won', v: 'Leave' },
  { lane: 0, name: 'Ops emailed', v: 'Process' },
  { lane: 2, name: 'Retyped', v: 'Connect' },
  { lane: 3, name: 'Kickoff plan', v: 'Agent' },
  { lane: 4, name: 'Team told', v: 'Script' },
  { lane: 0, name: 'Kickoff sent', v: 'Leave' },
];
const N = STEPS.length;
const AG = STEPS.findIndex((s) => s.v === 'Agent');
const C = {
  line: '#1C1F26', head: '#262A33', label: '#858B97', visit: '#111318', red: '#D8344D',
  node: '#6B717D', nodeOn: '#C9CDD5', trail: '#4A505C', run: '#C9CDD5', job: '#EEF0F3',
  name: '#9A9FAB', tag: '#C9CDD5', tagLeave: '#858B97',
};

/* timeline, ms */
const T = 12000, A0 = 400, HOP = 760, DWELL = 360, MOVE = HOP - DWELL;
const arrive = (i: number) => A0 + i * HOP;          // trace pass reaches step i
const TRACE_OUT = arrive(N - 1) + DWELL;            // trace job leaves the map
const R0 = 5200, R1 = 6400, R2 = 7200, R3 = 8200;   // run: start, reach agent, approved, finish
const OUT0 = 10800, OUT1 = 11400, STILL_AT = 9000;

type Attrs = Record<string, string | number>;
const NS = 'http://www.w3.org/2000/svg';
function el<K extends keyof SVGElementTagNameMap>(n: K, a: Attrs, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, n);
  for (const k in a) e.setAttribute(k, String(a[k]));
  if (parent) parent.appendChild(e);
  return e;
}

interface Step {
  cx: number; cy: number; room: number;
  visit: SVGRectElement; red: SVGRectElement | null;
  tag: SVGTextElement; name: SVGTextElement | null;
  ok: SVGRectElement | null; tick: SVGPathElement | null; tickLen: number;
}
interface Scene {
  dyn: SVGGElement; steps: Step[]; trail: SVGPathElement; run: SVGPathElement;
  nodes: SVGRectElement[]; job: SVGRectElement; L: number; S: number[];
  at: (s: number) => [number, number];
}

export default function HeroTrace() {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const box = boxRef.current, svg = svgRef.current;
    if (!box || !svg) return;
    let G: Scene | null = null;

    function build() {
      if (!box || !svg) return;
      const W = Math.round(box.clientWidth), H = Math.round(box.clientHeight);
      if (W < 10 || H < 10) { G = null; return; }
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      for (const n of Array.from(svg.children)) if (n.tagName !== 'title') n.remove();

      const HH = Math.round(Math.min(44, Math.max(32, H * 0.075)));
      const LW = W / LANES.length, RH = (H - HH) / N;
      const small = LW < 96, pad = small ? 8 : 12;
      const vx = (i: number) => Math.round(i * LW), hy = (j: number) => Math.round(HH + j * RH);

      /* the ruled grid: 1px rects on whole pixels, so lines stay crisp */
      const grid = el('g', { fill: C.line }, svg);
      for (let i = 1; i < LANES.length; i++) el('rect', { x: vx(i), y: 0, width: 1, height: H }, grid);
      for (let j = 1; j < N; j++) el('rect', { x: 0, y: hy(j), width: W, height: 1 }, grid);
      el('rect', { x: 0, y: HH - 1, width: W, height: 1, fill: C.head }, svg);

      const labels = el('g', { fill: C.label, class: 'tm', 'font-size': small ? 10 : 11, 'font-weight': 500, 'letter-spacing': small ? '0.05em' : '0.1em' }, svg);
      LANES.forEach((t, i) => {
        const tx = el('text', { class: 'tm', x: (i ? vx(i) + 1 : 0) + pad, y: Math.round(HH / 2) + 4 }, labels);
        tx.textContent = t.toUpperCase();
      });

      const dyn = el('g', {}, svg);
      const cellsG = el('g', {}, dyn);
      const steps: Step[] = STEPS.map((s, i) => {
        const x0 = s.lane ? vx(s.lane) + 1 : 0, x1 = s.lane < LANES.length - 1 ? vx(s.lane + 1) : W;
        const y0 = i ? hy(i) + 1 : HH, y1 = i < N - 1 ? hy(i + 1) : H;
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, isA = i === AG;
        const g = el('g', {}, cellsG);
        const visit = el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: C.visit, opacity: 0 }, g);
        const red = isA ? el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: C.red, opacity: 0 }, g) : null;
        const tag = el('text', { class: 'tm', x: x0 + pad, y: y0 + pad + 9, fill: isA ? '#FFFFFF' : s.v === 'Leave' ? C.tagLeave : C.tag, 'font-size': 10, 'font-weight': 500, 'letter-spacing': '0.08em', opacity: 0 }, g);
        tag.textContent = s.v.toUpperCase();
        /* the step's name, under its verdict and above the path line */
        let name: SVGTextElement | null = null;
        const nameY = y0 + pad + 25;
        if (nameY < cy - 6) {
          name = el('text', { class: 'ts', x: x0 + pad, y: nameY, fill: isA ? '#FFFFFF' : C.name, 'font-size': 12, opacity: 0 }, g);
          name.textContent = s.name;
        }
        /* approval box on the agent step: a person ticks it */
        let ok: SVGRectElement | null = null, tick: SVGPathElement | null = null, tickLen = 0;
        if (isA) {
          const bx = x1 - pad - 12, by = y0 + pad;
          ok = el('rect', { x: bx + 0.5, y: by + 0.5, width: 11, height: 11, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1, opacity: 0 }, g);
          tick = el('path', { d: `M${bx + 2.6} ${by + 6.2}L${bx + 5} ${by + 8.6}L${bx + 9.4} ${by + 3.4}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 1.6, 'stroke-linecap': 'square', 'stroke-linejoin': 'miter' }, g);
          tickLen = tick.getTotalLength();
          tick.setAttribute('stroke-dasharray', String(tickLen));
          tick.setAttribute('stroke-dashoffset', String(tickLen));
        }
        return { cx, cy, room: x1 - x0 - 2 * pad, visit, red, tag, name, ok, tick, tickLen };
      });
      /* names are all or nothing: try 12px, then 11px, else show verdicts only */
      const fits = () => steps.every((s) => s.name && s.name.getComputedTextLength() <= s.room);
      if (!fits()) {
        steps.forEach((s) => s.name && s.name.setAttribute('font-size', '11'));
        if (!fits()) steps.forEach((s) => { if (s.name) { s.name.remove(); s.name = null; } });
      }

      /* the route: down into the next step's row, then across to its tool */
      const pts: [number, number][] = [[steps[0].cx, steps[0].cy]], stop = [0];
      for (let i = 1; i < N; i++) {
        pts.push([steps[i - 1].cx, steps[i].cy], [steps[i].cx, steps[i].cy]);
        stop.push(pts.length - 1);
      }
      const cum = [0];
      for (let k = 1; k < pts.length; k++) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      const L = cum[cum.length - 1], S = stop.map((k) => cum[k]);
      const d = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
      const trail = el('path', { d, fill: 'none', stroke: C.trail, 'stroke-width': 1.5, 'stroke-dasharray': L, 'stroke-dashoffset': L }, dyn);
      const run = el('path', { d, fill: 'none', stroke: C.run, 'stroke-width': 1.5, 'stroke-dasharray': L, 'stroke-dashoffset': L }, dyn);
      const nodes = steps.map((s) => el('rect', { x: s.cx - 3, y: s.cy - 3, width: 6, height: 6, fill: C.node, opacity: 0 }, dyn));
      const js = small ? 8 : 10;
      const job = el('rect', { x: -js / 2, y: -js / 2, width: js, height: js, fill: C.job, opacity: 0 }, dyn);
      const at = (s: number): [number, number] => {
        s = Math.max(0, Math.min(L, s));
        let k = 1;
        while (k < cum.length - 1 && cum[k] < s) k++;
        const f = (s - cum[k - 1]) / ((cum[k] - cum[k - 1]) || 1);
        return [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * f, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * f];
      };
      G = { dyn, steps, trail, run, nodes, job, L, S, at };
    }

    function state(t: number) {
      if (!G) return;
      const { dyn, steps, trail, run, nodes, job, L, S, at } = G;

      /* 1 · trace pass: hop, stop, hop */
      let sT = 0;
      if (t >= A0) {
        const i = Math.min(N - 1, Math.floor((t - A0) / HOP)), local = t - arrive(i);
        sT = i === N - 1 || local < DWELL ? S[i] : S[i] + (S[i + 1] - S[i]) * easeInOut((local - DWELL) / MOVE);
      }
      trail.setAttribute('stroke-dashoffset', (L - sT).toFixed(1));

      /* 2 · run pass: straight through, one stop for approval */
      let sR = -1;
      if (t >= R0) {
        sR = t < R1 ? S[AG] * easeInOut((t - R0) / (R1 - R0))
          : t < R2 ? S[AG]
          : S[AG] + (S[N - 1] - S[AG]) * easeInOut(clamp((t - R2) / (R3 - R2)));
      }
      run.setAttribute('stroke-dashoffset', (L - Math.max(0, sR)).toFixed(1));

      steps.forEach((s, i) => {
        const ai = arrive(i);
        s.visit.setAttribute('opacity', clamp((t - ai) / 200).toFixed(2));
        if (s.name) s.name.setAttribute('opacity', clamp((t - ai) / 240).toFixed(2));
        const v = easeOut(clamp((t - ai - 220) / 240));
        s.tag.setAttribute('opacity', v.toFixed(2));
        s.tag.setAttribute('transform', `translate(0 ${(4 * (1 - v)).toFixed(2)})`);
        nodes[i].setAttribute('opacity', clamp((t - ai) / 160).toFixed(2));
        nodes[i].setAttribute('fill', sR >= S[i] - 0.5 ? C.nodeOn : C.node);
        if (s.red && s.ok && s.tick) {
          const r = clamp((t - ai - 220) / 320);
          s.red.setAttribute('opacity', r.toFixed(2));
          s.ok.setAttribute('opacity', r.toFixed(2));
          s.tick.setAttribute('stroke-dashoffset', (s.tickLen * (1 - easeOut(clamp((t - R1 - 150) / 320)))).toFixed(2));
        }
      });

      let o: number, p: [number, number];
      if (t < R0 - 240) { o = Math.min(clamp((t - 100) / 300), 1 - clamp((t - TRACE_OUT) / 240)); p = at(sT); }
      else { o = clamp((t - (R0 - 240)) / 240); p = at(Math.max(0, sR)); }
      job.setAttribute('opacity', o.toFixed(2));
      job.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);

      dyn.setAttribute('opacity', (1 - clamp((t - OUT0) / (OUT1 - OUT0))).toFixed(2));
    }

    build();
    const ctl = runLoop(svg, (t) => state(t === null ? STILL_AT : t), T);
    let pending = 0, alive = true;
    const rebuild = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => { build(); ctl.redraw(); });
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(box);
    document.fonts?.ready.then(() => { if (alive) rebuild(); });

    return () => {
      alive = false;
      cancelAnimationFrame(pending);
      ro.disconnect();
      ctl.stop();
    };
  }, []);

  return (
    <div className="box flush art" ref={boxRef}>
      <svg id="trace" ref={svgRef} role="img" aria-labelledby="trace-t">
        <title id="trace-t">
          One workflow traced across five tools: mail, CRM, billing, docs and chat. Each step gets a verdict: leave it,
          fix the process, add a script, connect two tools, or use an AI agent. Only one step gets an agent. The work then
          runs straight through and stops once, for a person to approve the agent&apos;s draft.
        </title>
      </svg>
    </div>
  );
}
