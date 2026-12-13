/* Site-wide facts. Change them here, not in the components. */

export const site = {
  name: 'Ravion Lab',
  url: 'https://ravionlab.com',
  email: 'dhrumin@ravionlab.com',
  title: 'Ravion Lab · AI agents where they help',
  description:
    'An engineer follows how work moves between your tools and fixes each step the simplest way that works. Free audit, one online session.',
} as const;

export const auditMailto = `mailto:${site.email}?subject=Free%20workflow%20audit`;
