'use client';

import { useEffect, useRef } from 'react';
import BookButton from '@/components/book-button';
import { NAV } from '@/lib/content';
import { site } from '@/lib/site';

export default function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !menu.current?.open) return;
      menu.current.open = false;
      menu.current.querySelector('summary')?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => {
    if (menu.current) menu.current.open = false;
  };

  return (
    <header className="head">
      <div className="head-bar">
        <a className="mark" href="/"><i aria-hidden="true" />{site.name}</a>
        <nav className="head-nav" aria-label="Main">
          {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <BookButton className="btn btn-primary btn-sm">Book a <span className="wide">sprint </span>call</BookButton>
        <details className="head-menu" ref={menu}>
          <summary aria-label="Menu"><i aria-hidden="true" /></summary>
          <nav aria-label="Menu">
            {NAV.map((l) => <a key={l.href} href={l.href} onClick={close}>{l.label}</a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
