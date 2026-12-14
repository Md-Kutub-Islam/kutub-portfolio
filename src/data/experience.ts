// Professional experience. Sourced from the résumé.

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  url?: string;
  summary: string;
  // `primary` points shown by default; the rest reveal on expand.
  primary: string[];
  more: string[];
  tags: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'SOCIALLIVO',
    role: 'Independent Full-Stack Developer',
    period: 'June 2026 — Present',
    url: 'https://sociallivo.in',
    summary:
      'Independently building and maintaining SOCIALLIVO, a full-stack SaaS platform designed to help creators, businesses and marketers automate Instagram engagement, manage conversations and capture leads.',
    primary: [
      'Independently handled product requirements, feature planning, system architecture, database design and end-to-end application development.',
      'Designed and developed the interactive dashboard, Instagram automation engine, backend services, REST APIs and database structure.',
      'Integrated Meta Graph API and webhook event handling for comments on posts, reels and stories.',
      'Built comment-triggered public replies and personalized direct messages, with dynamic variables, text, images, links, Follow Gate and Email Gate.',
      'Implemented lead capture and management, including CSV export.',
    ],
    more: [
      'Developed the frontend with Vue.js and Tailwind CSS, with backend services powered by Node.js and Express.js.',
      'Designed PostgreSQL schemas and REST APIs for application functionality and data management.',
      'Implemented passwordless email authentication, JWT-based authorization and subscription-based feature access.',
      'Integrated Razorpay subscription payments, payment webhooks, subscription validation, and free and paid plans.',
      'Used Redis for background job processing and automation workflows.',
      'Deployed backend services on Oracle Cloud VPS and frontend applications using Cloudflare Pages/Workers.',
      'Configured integrations, tested core functionality and verified end-to-end automation workflows.',
      'Researched Meta API permissions, webhook requirements and App Review; submitted the application for Advanced Access review. Public Instagram account connectivity is awaiting Meta approval.',
      'Product: https://sociallivo.in',
    ],
    tags: [
      'Vue.js',
      'Tailwind CSS',
      'Astro.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT',
      'PostgreSQL',
      'Redis',
      'Meta Graph API',
      'Webhooks',
      'Razorpay',
      'Oracle Cloud VPS',
      'Cloudflare Pages/Workers',
    ],
  },
  {
    company: 'Wiseboxs Softworks Pvt. Ltd.',
    role: 'Frontend Engineer',
    period: 'March 2025 — May 2026',
    location: 'India',
    summary:
      'Built product frontends across EdTech commerce, CPaaS and social tooling — shipping accessible, performant interfaces alongside backend, QA and product teams.',
    primary: [
      'Raised an EdTech commerce platform’s accessibility & performance score from below 60 to 90+.',
      'Built the frontend for a CPaaS platform, including RCS messaging interfaces.',
      'Built WhatsApp template management and contributed frontend features to Krafon.',
    ],
    more: [
      'Implemented complex forms, dynamic rendering and file uploads.',
      'Managed application state with Pinia and Redux Toolkit.',
      'Collaborated across frontend, backend, QA and product teams.',
      'Contributed to sprint planning, code reviews and production releases.',
    ],
    tags: ['Vue.js', 'Pinia', 'Redux Toolkit', 'Accessibility', 'Performance', 'CPaaS', 'RCS'],
  },
];
