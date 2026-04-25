export type Project = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  role: string;
  year: string;
  href: string;
  cover_label: string;
  cover_gradient: string;
  stack: string[];
  description: string;
  highlights: string[];
};

export const projects_data: Project[] = [
  {
    id: 'describe-ai',
    index: '01',
    title: 'DescribeAI',
    tagline: 'AI product description generator with usage-aware freemium.',
    role: 'Solo · Design + Build',
    year: '2024',
    href: 'https://describe-ai.vercel.app',
    cover_label: 'AI · Commerce',
    cover_gradient:
      'linear-gradient(135deg, #FF5E1A 0%, #FFB57A 45%, #6EE7FF 100%)',
    stack: ['React', 'Shadcn/UI', 'Supabase', 'Gemini 1.5'],
    description:
      'A web app that turns sparse product specs into rich, conversion-ready descriptions. Built with Supabase auth, usage tracking, and a freemium credit system that gates Gemini API calls.',
    highlights: [
      'Gemini 1.5 prompt scaffolding with tone + length controls',
      'Supabase auth + per-user usage ledger with rate limits',
      'Shadcn/UI component library, fully keyboard-accessible'
    ]
  },
  {
    id: 'multi-cart',
    index: '02',
    title: 'Multi-Cart Order System',
    tagline: 'Production cart engine for B2B commerce — pricing, promos, edge cases.',
    role: 'Lead Frontend · WizCommerce',
    year: '2023',
    href: '#contact',
    cover_label: 'Commerce · Systems',
    cover_gradient:
      'linear-gradient(135deg, #1A1A24 0%, #FF5E1A 60%, #FFB57A 100%)',
    stack: ['React', 'TypeScript', 'Zustand', 'Tailwind'],
    description:
      'Multi-cart workspace handling complex state synchronization across simultaneous orders, dynamic pricing recalculations, promo interactions, and merge / partial-update edge cases.',
    highlights: [
      '~40% reduction in order processing time',
      'Cart merge + partial update conflict resolution',
      'Optimistic UI with rollback on API failure'
    ]
  },
  {
    id: 'ag-grid-platform',
    index: '03',
    title: 'Scalable Datagrid Platform',
    tagline: '10K+ row datagrid with server-side rendering, sort, filter & pagination.',
    role: 'Architect · WizCommerce',
    year: '2023',
    href: '#contact',
    cover_label: 'Data · Performance',
    cover_gradient:
      'linear-gradient(135deg, #6EE7FF 0%, #1A1A24 50%, #FF5E1A 100%)',
    stack: ['AG Grid', 'React', 'TypeScript', 'REST'],
    description:
      'A configurable AG Grid abstraction supporting both client and server modes. Powers internal dashboards and customer-facing data views with consistent UX, virtualized rendering, and enterprise filters.',
    highlights: [
      'Renders 10K+ rows without jank',
      'Pluggable column schemas + saved view presets',
      'Server-side sort / filter / pagination contract'
    ]
  }
];
