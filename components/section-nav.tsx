'use client';

import { useEffect, useState } from 'react';
import { NAV } from '@/lib/content';

/* Header menu. A red bar marks the section in view. */
export default function SectionNav() {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const sections = NAV.map((l) => document.querySelector(l.href));
    const mark = () => {
      const line = window.innerHeight * 0.35;
      let cur = -1;
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top <= line) cur = i;
      });
      const end = sections[sections.length - 1];
      if (end && end.getBoundingClientRect().bottom < line) cur = -1;
      setCurrent(cur);
    };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', mark);
    return () => {
      window.removeEventListener('scroll', mark);
      window.removeEventListener('resize', mark);
    };
  }, []);

  return (
    <nav className="h-menu" aria-label="Sections">
      {NAV.map((l, i) => (
        <a
          key={l.href}
          href={l.href}
          className={i === current ? 'active' : undefined}
          aria-current={i === current ? 'true' : undefined}
        >
          <i>{l.n}</i>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
