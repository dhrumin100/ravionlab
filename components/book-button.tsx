'use client';

import type { MouseEvent, ReactNode } from 'react';
import { site } from '@/lib/site';

const NAMESPACE = 'popup';
const GIVE_UP_MS = 6000;
const HREF = `https://cal.com/${site.calLink}`;

const loadCal = async () => {
  const { getCalApi } = await import('@calcom/embed-react');
  return getCalApi({ namespace: NAMESPACE });
};
/* Pointing at the button fetches the Cal.com code early, so the popup opens sooner. */
const warmUp = () => { loadCal().catch(() => {}); };
const leave = () => window.location.assign(HREF);

/* Opens the Cal.com calendar in a popup on this page. If it can't load, goes to the Cal.com page. */
export default function BookButton({ className, children }: { className: string; children: ReactNode }) {
  const open = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    try {
      const cal = await loadCal();
      cal('ui', {
        theme: 'dark',
        layout: 'month_view',
        cssVarsPerTheme: { dark: { 'cal-brand': '#9B1C31', 'cal-brand-text': '#FFFFFF' }, light: { 'cal-brand': '#9B1C31' } },
      });
      cal('modal', { calLink: site.calLink, config: { theme: 'dark', layout: 'month_view' } });
      window.setTimeout(() => {
        if (!customElements.get('cal-modal-box')) leave();
      }, GIVE_UP_MS);
    } catch {
      leave();
    }
  };
  return <a className={className} href={HREF} onClick={open} onPointerEnter={warmUp} onFocus={warmUp}>{children}</a>;
}
