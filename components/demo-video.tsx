'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Demo } from '@/lib/content';

/* Shows a still image until someone presses play, so no video data loads before then.
   `auto` (flagship only) starts it silently in view on larger screens, unless the visitor
   prefers reduced motion or is saving data. */
export default function DemoVideo({ demo, auto = false }: { demo: Demo; auto?: boolean }) {
  const [started, setStarted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUs = useRef(false);

  const start = useCallback((byPerson: boolean) => {
    flushSync(() => setStarted(true));
    const v = video.current;
    if (!v) return;
    const small = window.matchMedia('(max-width: 719px)').matches;
    // The text in these recordings is only readable full screen on a phone.
    if (byPerson && small && root.current?.requestFullscreen) v.requestFullscreen?.().catch(() => {});
    else if (!small) v.playsInline = true;
    v.play().catch(() => {});
    if (byPerson) v.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const mayAuto = auto && !saveData && window.matchMedia('(min-width: 960px) and (prefers-reduced-motion: no-preference)').matches;
    const io = new IntersectionObserver(([entry]) => {
      const v = video.current;
      if (entry.intersectionRatio >= 0.5) {
        if (!v && mayAuto) queueMicrotask(() => start(false));
        else if (v && pausedByUs.current) v.play().catch(() => {});
        pausedByUs.current = false;
      } else if (!entry.isIntersecting && v && !v.paused) {
        pausedByUs.current = true;
        v.pause();
      }
    }, { threshold: [0, 0.5] });
    io.observe(root.current);
    return () => io.disconnect();
  }, [auto, start]);

  return (
    <div className="video" ref={root}>
      {started ? (
        <video ref={video} src={`/demos/${demo.file}.mp4`} poster={`/demos/${demo.file}.webp`} width={1920} height={1080} controls muted preload="auto" aria-label={`${demo.title}. ${demo.alt}`} />
      ) : (
        <button type="button" aria-label={`Play demo: ${demo.title}`} onClick={() => start(true)}>
          <img src={`/demos/${demo.file}.webp`} alt="" width={1280} height={720} loading="lazy" decoding="async" />
          <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
        </button>
      )}
    </div>
  );
}
