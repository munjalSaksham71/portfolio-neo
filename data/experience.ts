export type ExperienceEntry = {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  start_year: string;
  end_year: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience_data: ExperienceEntry[] = [
  {
    id: 'wizcommerce',
    company: 'WizCommerce',
    role: 'Software Engineer, Frontend',
    location: 'Bengaluru, IN',
    period: 'Sep 2022 — Present',
    start_year: '2022',
    end_year: 'Now',
    summary:
      'Architecting data-heavy commerce surfaces, complex cart flows, and a dynamic promo engine for a fast-growing B2B SaaS.',
    highlights: [
      'Lifted application performance ~25% across 15+ high-traffic screens via code-splitting, lazy loading, and memoization.',
      'Designed an AG Grid–powered datagrid handling 70K+ records with server-side sort, filter, and pagination.',
      'Shipped a multi-cart ordering system in React + TS — pricing, promo interactions, partial updates — cutting order time ~40%.',
      'Engineered a configurable product customization system supporting 8+ field types — text, number, single/multi-select, media upload (JPEG, video, PDF) — with per-field view variants (swatch, dropdown, chip, radio) and upload constraints (single/multiple, min/max thresholds), enabling merchants to define complex product experiences without code changes.',
      'Architected a full-scale Discount Engine from scratch — supporting automatic and manual discounts at both product and cart level, customer and product segmentation, and dynamic rule evaluation via JSON Logic — replacing hardcoded promo logic with a flexible, campaign-ready system that non-technical teams can configure independently.',
      'Integrated multiple payment gateways end-to-end — tokenization, refund flows, and subscription billing — owning the full frontend payment journey from form capture to post-transaction state management.'
    ],
    stack: ['React', 'TypeScript', 'AG Grid', 'Redux', 'Tailwind', 'Node.js']
  },
  {
    id: 'medzo',
    company: 'MEDZO Technologies',
    role: 'Frontend Engineer Intern',
    location: 'Remote',
    period: 'Oct 2021 — May 2022',
    start_year: '2021',
    end_year: '2022',
    summary:
      'Built and optimized React applications for an EdTech platform serving 200+ active learners.',
    highlights: [
      'Cut load times 40% through component refactoring, smarter API handling, and performance testing.',
      'Implemented robust form validation + async request handling, dropping server-side errors by ~35%.',
      'Delivered 20+ responsive pages using React Router, Redux, and Context API in an Agile cadence.',
      'Built a scalable education portal with auth, course management, and progress tracking for 200+ students.'
    ],
    stack: ['React', 'Redux', 'Context API', 'React Router', 'SASS']
  }
];
