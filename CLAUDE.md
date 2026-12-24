# Ravion Lab: marketing site (ravionlab.com)

Single-page site for **Ravion Lab**: Dhrumin finds manual busywork in growing operations teams and builds the simplest fix (a script, a connection or an AI agent) on the tools they already use. Goal of the page: get a visitor to book a free 20–30 minute sprint call.

**Design:** follows the mockup and art direction Dhruvin approved on 2026-12-24: "quiet dark editorial with two warm paper breaks", near-black and burgundy. Earlier versions (Ledger, white and cobalt, quote card in the hero) are rejected. The code here is the source of truth.

## Stack

- Next.js 16.5 App Router, `output: 'export'`, static HTML in `out/`. React 19.3, TypeScript strict.
- Plain CSS in `app/globals.css`, no Tailwind. DM Sans, Instrument Serif italic and JetBrains Mono (demo labels), self-hosted by `next/font`.
- Netlify hosting. Cal.com for booking (popup only). No env vars, backend, cookies or analytics.

## Commands

```
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # static export to out/
```

## Deploy path

`dhrumin100/ravionlab` main → pull request into the fork `ravionlab/ravionlab` main → Netlify publishes automatically. The fork does not update itself.

## Structure

```
app/page.tsx                 all sections (server component)
app/privacy/page.tsx         privacy policy; update it if a tracker, booking tool or new form is added
app/opengraph-image.png      1200x630 link preview (+ .alt.txt)
components/hero-arc.tsx      client: 3D canvas arc in the hero (see Rules)
components/demo-video.tsx    client: still image until play; the flagship starts silently in view on large screens
components/book-button.tsx   client: every booking button; opens the Cal.com popup, code loads on hover or click
components/demo-tabs.tsx     client: accessible tabs for demos 4 to 7
components/site-header.tsx   client: sticky frosted bar, mobile menu
lib/content.ts               repeated copy: demos, FAQ, sample map, promises
lib/site.ts                  name, email, links, photo, booking link
```

Anchors: `#demos #how #guardrails #engineer #faq #book`.

## Waiting on Dhruvin (left out of the page until supplied, never shown as placeholders)

- `site.photo`: 4:5 portrait. Until then the quote stands alone; with a photo it overlaps the photo's edge.
- `site.linkedin`.
- A starting price for the sprint (FAQ "What does it cost?").

## Rules

- Booking: one button in each place (header, hero, close), and the calendar opens only on click. Dhruvin rejected an always-open calendar and removed the message form on 2026-12-25. He also dropped the word "trace": the free call is the "sprint call", the paid build is the "sprint".
- No invented results, client logos, testimonials or numbers. Demos carry a "Sample data demo" tag.
- **Motif:** messy real-world input, then calm structured output, with a human yes. Every new demo scene follows it.
- Hero: one claim, one sentence, two buttons, then the arc from his mockup. No badge, trust line or section title above the demos (Dhruvin removed them on 2026-12-24). The arc must stay (he asked for it back on 2026-12-24) and must mean something: it is the horizon of a 3D globe (the visitor's business) turning under the lit point. A few parts drift loose on the left, then a clean grid of light builds itself on the right with one low chain of linked points. Keep it sparse: a dense grid with many links was rejected as crowded, and 3D satellites were rejected too. No names on it: document chips ("RFQ PDF") and tool labels ("Email", "Calendar") were rejected because they make the offer look small. It has a pause button and draws one still frame under reduced motion.
- Order: hero, demos, linen (fit), how, guardrails, linen (engineer + FAQ), close. Hero and demos share one near-black background with no seam. No other light sections, no blue.
- Demos: one large card, two medium, four behind tabs. Recordings are 60-second silent 1080p MP4s with a WebP still of the same name in `public/demos/`. Copy must match what the recording shows.
- Dhruvin found the first burgundy too bright: buttons `#9B1C31`, cards `#2A0A12` / `#21090F`, wine band `#1A080E`, small rose text `#D98A96`, serif phrase `#EDB4BD`. Never fill a large area with the button red.
- One Instrument Serif italic phrase per section heading (`<em>`), never more.
- No boxes in the linen sections, timeline, or sample map table.
- Glow only on the horizon and behind the closing section. Grain is `public/grain.png`; an SVG noise filter was far too slow to draw.
- Green means approved. Amber means a person needs to look.
- First person ("I"), plain words.
- Check 360/390/768/1024/1440 and `prefers-reduced-motion`.

## Gotchas

- Metadata routes need `export const dynamic = 'force-static'` under static export.
- Background browser tabs freeze transitions and IntersectionObserver. Test the hero drawing in a foreground tab.
