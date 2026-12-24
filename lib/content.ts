/* Page copy that repeats in a pattern. One-off copy lives in app/page.tsx. */

export const NAV = [
  { href: '/#demos', label: 'Demos' },
  { href: '/#how', label: 'How it works' },
  { href: '/#guardrails', label: 'Guardrails' },
  { href: '/#faq', label: 'FAQ' },
];

export const FIT = [
  'Your team retypes RFQs, invoices or purchase orders into spreadsheets or an ERP every day.',
  'Order status lives across WhatsApp chats, email threads and one person’s memory.',
  'You tried an AI tool once. It tripped on real cases, and everyone went back to doing it by hand.',
  'You know which job is wasting the hours. You can’t pull someone off daily work for weeks to fix it.',
] as const;

export type Demo = {
  id: string;
  title: string;
  text: string;
  /** What the recording shows, for screen readers. */
  alt: string;
  /** Name of the .mp4 and .webp still in public/demos/. */
  file: string;
};

export const FLAGSHIP: Demo & { fix: string; human: string } = {
  id: 'rfq',
  title: 'RFQ PDF to structured quote and ERP draft',
  text: 'Reads a messy RFQ, pulls out part, material, dimensions, tolerance and quantity, flags what’s missing, and drafts a priced quote with GST.',
  fix: 'AI reading, rule-based pricing and an ERP connection',
  human: 'Checks the flagged specs while the quote is still a draft',
  alt: 'An RFQ PDF becomes a line item table, two specs are flagged, and a priced quote is saved to the ERP as a draft.',
  file: 'demo-01-rfq-quote',
};

export const MID_DEMOS: Demo[] = [
  {
    id: 'dispatch',
    title: 'Dispatch updates: chat to live board',
    text: 'Turns scattered WhatsApp and email updates into one live order board. Delays come first, and the customer alert waits for approval.',
    alt: 'Five chat and email updates move three orders across a board. A delayed order is listed first with a drafted customer alert.',
    file: 'demo-02-dispatch-tracker',
  },
  {
    id: 'match',
    title: 'Invoice, PO and GRN three-way match',
    text: 'Checks every invoice line against the purchase order and the goods receipt. Clean lines pass, and mismatches wait for a person.',
    alt: 'Four invoice lines are matched. One is approved, and a quantity, a price and a GST mismatch go to a person.',
    file: 'demo-03-invoice-3way-match',
  },
];

export const MORE_DEMOS: (Demo & { tab: string })[] = [
  { id: 'print', tab: 'Fulfillment', title: 'Order to print-ready mockup', text: 'Customer artwork becomes mockups and a print sheet. One barcode scan then creates the label, manifest, invoice and a draft tracking email.', alt: 'A logo is placed on a T-shirt and a tote, a job barcode is scanned and four shipping documents are created.', file: 'demo-04-print-mockup-fulfillment' },
  { id: 'agency', tab: 'Agency', title: 'Client request to delivery', text: 'A content request becomes a brief with deadlines and a matched writer. It passes quality checks, then goes to the client for approval.', alt: 'A client request becomes a brief, is assigned to a writer, passes five checks and is approved by the client.', file: 'demo-05-agency-pipeline' },
  { id: 'maps', tab: 'Local leads', title: 'Local leads, scored with reasons', text: 'Search a city and a category. Each website is checked and scored out of 100, with the reasons shown. Outreach waits for approval.', alt: 'Five dental clinics are found on a map, scored and ranked, and one drafted message is approved by a person.', file: 'demo-06-maps-lead-scoring' },
  { id: 'pitch', tab: 'PR outreach', title: 'Journalist research and pitches', text: 'Matches a story to reporters by what they recently wrote, then drafts the pitch. Duplicates are caught before anything is sent.', alt: 'Three reporters are scored against a story. One pitch is approved and a duplicate is held.', file: 'demo-07-journalist-pitch' },
];

export type Verdict = 'Rule' | 'Connect' | 'AI' | 'Leave alone';

export const SAMPLE_MAP: { step: string; verdict: Verdict; result: string }[] = [
  { step: 'Save the RFQ from email', verdict: 'Connect', result: 'New RFQs arrive in one queue' },
  { step: 'Read items and specs from the PDF', verdict: 'AI', result: 'Lines are drafted, unclear ones flagged' },
  { step: 'Work out GST and totals', verdict: 'Rule', result: 'A formula, the same every time' },
  { step: 'Decide the margin', verdict: 'Leave alone', result: 'Stays with your sales lead' },
  { step: 'Type the quote into the ERP', verdict: 'Connect', result: 'Saved as a draft for review' },
];

export const PROMISES = [
  { icon: 'hand', title: 'A person approves what matters', text: 'Anything that sends an email, issues an invoice, moves money or deletes data waits for a human click.' },
  { icon: 'plug', title: 'No rip and replace', text: 'I build around the software, spreadsheets, email and chat tools you already use.' },
  { icon: 'rule', title: 'No AI where a rule works', text: 'If a script solves a step cleanly, a script is what you get. It’s cheaper, faster and predictable.' },
] as const;

export const FAQ = [
  { q: 'What does it cost?', a: 'The sprint call is free. The sprint itself has one fixed price, agreed in writing before any work starts, so there is no hourly billing. The price depends on the workflow, so you get it after the call.' },
  { q: 'How much time does my team need to spend?', a: 'One 20–30 minute call to map the workflow, short messages about real examples during the sprint, and a quick review on Day 5 and Day 10.' },
  { q: 'Our data lives in messy PDFs, spreadsheets and WhatsApp. Can you still work with it?', a: 'Yes. Most operations work starts there. Messy inputs get handled first, and anything unclear is flagged for a person to check.' },
  { q: 'Could our team build this with AI coding tools?', a: 'Probably a prototype. What you’re paying for comes after the demo: odd cases, testing on real data, approval steps, logs, and keeping it working when a tool changes.' },
  { q: 'Who owns the code and workflows afterwards?', a: 'You do. Everything built in your sprint is documented and handed over, with no lock-in.' },
  { q: 'What happens if a workflow gets something wrong?', a: 'We agree what counts as a pass or a fail on Day 1. People approve anything that leaves the building, every run is logged, and it’s adjusted against real odd cases before rollout.' },
  { q: 'Are the demos real client projects?', a: 'No. They use made-up sample data, so you can see how each workflow runs without exposing anyone’s private business data.' },
];
