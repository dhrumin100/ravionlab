/* Site-wide facts. Change them here, not in the components.
   null means "not supplied yet": the page leaves that item out instead of showing a placeholder. */

export const site = {
  name: 'Ravion Lab',
  url: 'https://ravionlab.com',
  email: 'dhrumin@ravionlab.com',
  title: 'Ravion Lab | AI and workflow automation for growing teams',
  description:
    'I find manual busywork in growing teams and build the simplest fix: a script, a connection or an AI agent, on the tools you already use.',
  x: 'https://x.com/Dhrumin1000',
  github: 'https://github.com/Dhrumin10',
  linkedin: null as string | null,
  /** Cal.com event as 'username/event'. Every booking button opens it in a popup. */
  calLink: 'ravionlab-yfrbvh/automation-sprint',
  /** Portrait in public/, 4:5, at least 960x1200. Example: '/dhrumin.jpg' */
  photo: null as string | null,
};
