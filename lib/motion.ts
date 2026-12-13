/* Shared motion helpers for the client-side animations. */

export const clamp = (p: number) => (p < 0 ? 0 : p > 1 ? 1 : p);
export const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
export const easeInOut = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

/**
 * Runs draw(t) every frame while `el` is on screen, and pauses off screen.
 * With prefers-reduced-motion it calls draw(null) once: the caller draws a still frame.
 */
export function runLoop(el: Element, draw: (t: number | null) => void, period: number) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const t0 = performance.now();
  let visible = false;
  let raf = 0;

  const frame = (now: number) => {
    draw((now - t0) % period);
    raf = requestAnimationFrame(frame);
  };
  const update = () => {
    cancelAnimationFrame(raf);
    if (!visible) return;
    if (reduce.matches) {
      draw(null);
      return;
    }
    raf = requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    update();
  });
  io.observe(el);
  reduce.addEventListener('change', update);

  return {
    /** Redraws the still frame after a rebuild (the animated loop redraws itself). */
    redraw: () => {
      if (visible && reduce.matches) draw(null);
    },
    stop: () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      reduce.removeEventListener('change', update);
    },
  };
}
