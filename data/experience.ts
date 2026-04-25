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
      'Designed an AG Grid–powered datagrid handling 10K+ records with server-side sort, filter, and pagination.',
      'Shipped a multi-cart ordering system in React + TS — pricing, promo interactions, partial updates — cutting order time ~40%.',
      'Built a JSON-rule promo engine with cart-level + product-level discounts and best-price auto-selection.',
      'Engineered a configurable product customization system with dependency-driven modifier logic, rendered dynamically in the UI.'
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
