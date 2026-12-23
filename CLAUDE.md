# Ravion Lab — marketing site (ravionlab.com)

Single-page site for **Ravion Lab**: an engineer follows how work moves between a client's tools and fixes each step the simplest way (process, script, connection, or an AI agent with a person approving). Free audit, one online session.

**Design source of truth:** `d:\01Web_dev_workspace\active\experiments\ravion-lab-site\design-versions\ravion-ledger.html` (Version 1 "Ledger", approved by Dhruvin 2026-12-13). This app is a 1:1 port of that file; layout was verified identical at 1440 / 1024 / 768 / 390px (same page height, section offsets, button widths). Change the design there first, then port.

## Stack

- Next.js 16.5 App Router, `output: 'export'` → static HTML in `out/`
- React 19.3, TypeScript strict (no ignored build errors)
- Plain CSS in `app/globals.css` (copied from the HTML's `<style>`). **No Tailwind**: the design is a hand-tuned stylesheet; translating it to utilities would only add drift.
- Fonts: Geist + Geist Mono via `next/font/google` (self-hosted at build). CSS reads them as `--font-geist` / `--font-geist-mono`.
- Hosting: Netlify (`netlify.toml`: `npm run build`, publish `out/`). No env vars, no backend, no analytics. The booking form uses Netlify Forms.

## Commands

```
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # static export to out/
```

## Structure

```
app/layout.tsx          fonts, metadata (title, description, OG, canonical), <html data-scroll-behavior="smooth">
app/page.tsx            all sections (server component)
app/globals.css         design tokens + every component class
app/robots.ts, sitemap.ts   static (force-static, required for export)
components/hero-trace.tsx   client: the hero SVG animation (workflow trace)
components/audit-form.tsx   client: booking form (validation, sending, sent, failed states)
public/__forms.html         form definition Netlify reads at deploy; field names must match audit-form.tsx
components/section-nav.tsx  client: header menu, red bar on the section in view
lib/content.ts          repeated copy: nav, facts, stages, agents table, example, chips, promises
lib/site.ts             name, url, email, title, description
lib/motion.ts           clamp/ease helpers + runLoop (pauses off screen, still frame for reduced motion)
```

Anchors: `#method #agents #guardrails #engineer #contact #book` (`#book` is the form inside `#contact`).

## Rules carried from the brief

- No gradients, glows or blurred blobs. No blue/purple, no orange. Red (`#F0576C` / `#D8344D`) is the only accent; in the hero, red only ever means "agent".
- No invented results, client logos, testimonials or numbers. The example company is labelled "made up".
- No founder name on the site; the engineer section stays anonymous. Contact: dhrumin@ravionlab.com.
- No count of free audits left, nothing implying on-site visits, no company-size range.
- Every visible line is a box edge; text never crosses a line. Check at 360/390/768/1024/1440.
- Respect `prefers-reduced-motion` (hero shows its finished still frame).

## Gotchas

- **Geist Mono has no "→" glyph.** `adjustFontFallback: false` on Geist_Mono drops Next's Arial-based fallback face, so the arrow comes from the system monospace font as in the HTML. With the default, buttons render a long Arial arrow and are wider.
- SVG `<text>` can't use `var()` in presentation attributes: hero text uses classes `.tm` / `.ts`, styled in CSS.
- Metadata routes (`robots.ts`, `sitemap.ts`) need `export const dynamic = 'force-static'` under static export.
- **Booking form:** Netlify finds forms by reading static HTML at deploy, so form detection must be on in the Netlify dashboard *before* the deploy. The page posts to `/__forms.html`. Adding or renaming a field means editing both files. Local servers don't handle the POST, so real delivery can only be tested on a Netlify deploy.

## Current state (2026-12-23)

- Booking form added in the closing section (name, work email, company optional, work). Tested locally against a stand-in endpoint; real Netlify delivery and email notification not yet confirmed.

- Ported from the approved HTML. Logo intentionally omitted (Dhruvin will supply it): header shows the name "ravion.lab" as text; the engineer avatar cell shows "FDE". No favicon yet.
- The HTML's "Still frame" review button is not ported (it was a design-review tool, not part of the site).
- Old v0 "agentic AI studio" code is in git history (commit bb08dc7).
