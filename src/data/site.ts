// Single config driving hero / projects / skills / blog sections
// (pattern inspired by magicuidesign/portfolio, MIT — reimplemented for TanStack Start)
export const siteData = {
  name: 'Certfolio',
  tagline: 'What I learned, what I built.',
  skills: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'shadcn/ui', 'Magic UI', 'i18next', 'Zustand'],
  projects: [
    { name: 'POW! ARCADE', url: 'https://ppgs8903.github.io/pow-arcade/', tint: 'bg-tint-peach' },
    { name: 'LogicOracly', url: 'https://ppgs8903.github.io/LogicOraclyOrganizer/', tint: 'bg-tint-lavender' },
    { name: 'PostLingo', url: 'https://ppgs8903.github.io/postlingo/', tint: 'bg-tint-sky' },
    { name: 'Certfolio', url: 'https://ppgs8903.github.io/certfolio/', tint: 'bg-tint-mint' },
  ],
  posts: [
    {
      slug: 'gacco-ga149',
      titleKey: 'blog.postTitle',
      descKey: 'blog.postDesc',
      date: '2026-12-27',
      tags: ['gacco', 'AI', 'course-review'],
      featured: true,
    },
  ],
} as const
