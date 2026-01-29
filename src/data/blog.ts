export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readingTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'ai-guardrails-in-production',
    title: 'Building AI Guardrails That Hold Up in Production',
    excerpt: 'Pattern libraries, evaluation harnesses, and incident playbooks for safe LLM rollouts.',
    date: '2026-01-10',
    category: 'AI',
    readingTime: '6 min',
  },
  {
    slug: 'modern-cloud-landing-zones',
    title: 'Modern Cloud Landing Zones: A Practical Blueprint',
    excerpt: 'Balancing speed and safety with golden paths, policy-as-code, and drift controls.',
    date: '2025-12-15',
    category: 'Cloud',
    readingTime: '7 min',
  },
  {
    slug: 'design-systems-for-enterprise',
    title: 'Design Systems That Scale for Enterprise SaaS',
    excerpt: 'Accessibility, motion guidelines, and governance that keep product teams fast.',
    date: '2025-11-28',
    category: 'Product',
    readingTime: '5 min',
  },
];
