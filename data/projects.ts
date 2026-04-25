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
    title: 'Scalable Datagrid',
    tagline: '70K+ row datagrid with server-side rendering, sort, filter & pagination.',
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
      'Renders 70K+ rows without jank',
      'Pluggable column schemas + saved view presets',
      'Server-side sort / filter / pagination contract'
    ]
  },
  {
    id: 'promo-code-engine',
    index: '04',
    title: 'Promo Code Engine',
    tagline: 'Rule-driven promotion system for product and cart-level campaigns.',
    role: 'Architect · WizCommerce',
    year: '2024',
    href: '#contact',
    cover_label: 'Commerce · Promotions',
    cover_gradient:
      'linear-gradient(135deg, #FF5E1A 0%, #1A1A24 48%, #6EE7FF 100%)',
    stack: ['React', 'TypeScript', 'JSON Logic', 'Redux'],
    description:
      'A full-scale promo platform replacing hardcoded discounts with configurable campaign rules. Supports automatic and manual promo codes, segmentation, and dynamic evaluation at runtime.',
    highlights: [
      'Product-level + cart-level discount orchestration',
      'Automatic and manual promo code application flows',
      'Non-technical teams can configure campaigns independently'
    ]
  },
  {
    id: 'customisable-product-system',
    index: '05',
    title: 'Product Customisation',
    tagline: 'Dynamic product customisation forms with rich field and upload controls.',
    role: 'Lead Frontend · WizCommerce',
    year: '2024',
    href: '#contact',
    cover_label: 'Commerce · Configuration',
    cover_gradient:
      'linear-gradient(135deg, #1A1A24 0%, #6EE7FF 45%, #FFB57A 100%)',
    stack: ['React', 'TypeScript', 'Zustand', 'Tailwind'],
    description:
      'A configurable product customisation system that renders from backend metadata to support diverse merchant needs without code changes. Includes multiple input variants and media upload constraints.',
    highlights: [
      '8+ field types including media uploads (JPEG, video, PDF)',
      'Variant rendering with swatch, dropdown, chip, and radio',
      'Per-field upload limits with min/max and single/multi controls'
    ]
  }
];
