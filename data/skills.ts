export type SkillCategory = {
  id: string;
  label: string;
  span: string;
  items: string[];
  accent?: boolean;
};

export const skills_data: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    span: 'md:col-span-3 md:row-span-2',
    accent: true,
    items: ['React', 'Next.js', 'TypeScript', 'Redux', 'Zustand', 'Context API', 'React Router']
  },
  {
    id: 'languages',
    label: 'Languages',
    span: 'md:col-span-3',
    items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL']
  },
  {
    id: 'styling',
    label: 'Styling',
    span: 'md:col-span-3',
    items: ['Tailwind CSS', 'Material UI', 'Ant Design', 'shadcn/ui', 'SASS']
  },
  {
    id: 'backend',
    label: 'Backend',
    span: 'md:col-span-2',
    items: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets']
  },
  {
    id: 'databases',
    label: 'Databases',
    span: 'md:col-span-2',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Supabase']
  },
  {
    id: 'tools',
    label: 'Tools',
    span: 'md:col-span-2',
    items: ['Git', 'Vite', 'Webpack', 'Vercel', 'Cypress', 'Jest', 'Sentry', 'Lighthouse', 'Docker', 'AWS']
  }
];

export const tech_marquee_items = [
  'React',
  'TypeScript',
  'Next.js',
  'AG Grid',
  'GSAP',
  'Tailwind CSS',
  'Supabase',
  'Node.js',
  'Zustand',
  'Redux',
  'Vercel',
  'PostgreSQL',
  'shadcn/ui',
  'WebSockets',
  'Docker',
  'AWS'
];
