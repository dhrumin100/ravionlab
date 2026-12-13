/* Page copy that repeats in a pattern. One-off copy lives in app/page.tsx. */

export const NAV = [
  { href: '#method', n: '01', label: 'Method' },
  { href: '#agents', n: '02', label: 'Agents' },
  { href: '#guardrails', n: '03', label: 'Guardrails' },
  { href: '#engineer', n: '04', label: 'Engineer' },
] as const;

export const FACTS = [
  'Free audit · one online session',
  'Runs on your tools, no migrations',
  'A person approves what matters',
];

export const STAGES = [
  {
    name: 'Trace',
    when: 'One session',
    free: true,
    text: 'On a video call with the people who do the work, we follow one workflow on their own screens: every tool, every handoff, every exception.',
    keep: 'A one-page map with a verdict on every step, and the one number worth moving.',
  },
  {
    name: 'Immerse',
    when: 'Days 1–10',
    text: 'An engineer joins your team online: your tools, your Slack or Teams channels, your weekly calls, with one named person on your side. We learn the work, build the first pieces and test them on 50 real cases.',
    keep: 'A written go or no-go, with the cost, the risks and what it would save.',
  },
  {
    name: 'Build',
    when: 'Weeks 3–8',
    text: 'We build on the systems you already run. No migrations. Anything that sends, pays or commits waits for an approval your team controls.',
    keep: 'A working system that passes its tests on live work.',
  },
  {
    name: 'Run',
    when: 'Ongoing',
    text: "We run it with your team, adjust it as the work changes and re-test it when better models arrive. When you're ready, we hand it over with documentation and train the people who will own it.",
    keep: 'A workflow that runs without anyone carrying it.',
  },
];

/** What a build uses, in legend order: process, script, connect, agent. */
export type Uses = [boolean, boolean, boolean, boolean];

export const AGENTS: { name: string; does: string; tools: string; uses: Uses; usesLabel: string }[] = [
  { name: 'Onboarding agent', does: 'Turns a signed deal into a ready onboarding page, billing set-up and a drafted kickoff plan', tools: 'HubSpot · Slack · Notion', uses: [false, false, true, true], usesLabel: 'Connect + agent' },
  { name: 'Inbox triage agent', does: 'Sorts and routes shared-inbox requests and drafts the replies. A person sends.', tools: 'Gmail · Zendesk · Front', uses: [false, false, false, true], usesLabel: 'Agent + review' },
  { name: 'Invoice handoff', does: 'Moves finished work to billing the same day, so invoices go out on time', tools: 'CRM · Xero · Stripe', uses: [false, false, true, false], usesLabel: 'Connect' },
  { name: 'Reconciliation agent', does: 'Matches bank lines by rule and explains the odd ones for your accountant', tools: 'QuickBooks · Bank · Sheets', uses: [false, true, false, true], usesLabel: 'Script + agent' },
  { name: 'Contract watch agent', does: 'Reads renewal dates, terms and obligations out of PDFs and flags them early', tools: 'Drive · DocuSign', uses: [false, false, false, true], usesLabel: 'Agent + review' },
  { name: 'Hiring coordinator', does: 'Schedules interviews, sends reminders and chases feedback. People make every call.', tools: 'Ashby · Calendar · Slack', uses: [false, false, true, false], usesLabel: 'Connect' },
  { name: 'Board pack agent', does: 'Pulls the numbers from every tool and drafts the monthly story for you to edit', tools: 'Notion · Sheets · Slides', uses: [false, true, false, true], usesLabel: 'Script + agent' },
  { name: 'Vendor intake', does: 'One intake form, documents checked, supplier set up in accounting', tools: 'Forms · Drive · NetSuite', uses: [true, true, false, false], usesLabel: 'Process + script' },
];

/* "Agent + review" reads as "Agent with review" for screen readers. */
export const usesAria = (label: string) =>
  label.replace(' + review', ' with review').replace(' + ', ' and ');

export const EXAMPLE = [
  { n: '01', stage: 'Trace', title: 'We found', text: 'A new customer waits about four days to get started. Their details get retyped by three people across Slack, Notion and billing.' },
  { n: '02', stage: 'Immerse', title: 'We decided', text: 'Only writing the welcome plan needs AI. The rest needs a short handoff form and two tool connections. We tested it on 50 past customers.' },
  { n: '03', stage: 'Build', title: 'We built', text: 'The onboarding agent creates the customer file, drafts the billing and writes the welcome plan from the call notes. The account manager approves before anything goes out.' },
  { n: '04', stage: 'Run', title: 'What changes', text: 'New customers are set up the same day. One person approves, and nobody retypes anything.' },
];

export const CHIPS = ['Human approval', 'Read-only first', 'Full action log', 'Agreed off switch'];

export const PROMISES = [
  { title: 'A person approves what matters', text: 'Anything that sends, pays, commits or deletes waits for a human yes.' },
  { title: 'No rip and replace', text: 'We build on the software your team already uses. Migrations are rarely the answer.' },
  { title: 'No AI where rules work', text: "If a script does it reliably, a script is what you get. It's cheaper and it doesn't guess." },
];
