export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  displayValue: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  image?: string;
  imageAlt: string;
  imagePosition?: 'top' | 'center';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  workMode: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  placement: string;
  title: string;
  date: string;
  organizers: string;
  summary: string;
  prize: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface EducationItem {
  id: string;
  faculty: string;
  university: string;
  period: string;
}

export const portfolioContent = {
  meta: {
    brandMonogram: 'MA',
    brandName: 'Mahmoud Azab',
    skipToContent: 'Skip to main content',
    mobileMenuOpenLabel: 'Open navigation menu',
    mobileMenuCloseLabel: 'Close navigation menu',
    primaryNavLabel: 'Primary navigation',
  },

  nav: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
    { id: 'credentials', label: 'Education', href: '#credentials' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  profile: {
    name: 'Mahmoud Azab Mohamed',
    title: 'Front-End Developer | React Developer',
    location: 'Cairo, Egypt',
    email: 'mahmoudazaab034@gmail.com',
    phonePlaceholder: 'Phone number (to be added)',
    availabilityLabel: 'Freelance Front-End Developer (React.js) · Remote',
  },

  hero: {
    eyebrow: 'Front-End Developer | React Developer',
    headline: 'Mahmoud Azab Mohamed',
    subheadline:
      'Building production web applications with React, TypeScript, and Tailwind CSS — from bilingual agency platforms and multi-tenant SaaS dashboards to mobile-first digital menus and educational systems.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in Touch',
      href: '#contact',
    },
    facts: [
      { label: 'Location', value: 'Cairo, Egypt' },
      { label: 'Role', value: 'Freelance Front-End Developer (React.js)' },
      { label: 'Focus', value: 'React 19, TypeScript & Tailwind CSS' },
    ],
  },

  about: {
    index: '01',
    eyebrow: 'About',
    title: 'Focused on clean interfaces and production delivery.',
    paragraphs: [
      'I am Mahmoud Azab Mohamed, a Front-End and React Developer based in Cairo, Egypt, currently studying at the Faculty of Computers and Artificial Intelligence, Qena National University (2023 – 2027, expected).',
      'Working as a remote freelance React.js developer since 2024, I have delivered client-facing websites and web applications spanning bilingual Arabic RTL / English LTR agency platforms, multi-tenant sales and inventory SaaS systems, corporate websites, mobile-first QR menus, and educational platforms.',
    ],
    highlights: [
      { label: 'Base', value: 'Cairo, Egypt' },
      { label: 'Experience', value: '2024 – Present (Remote Freelance)' },
      { label: 'Delivered Work', value: '5 Production Web Projects' },
      { label: 'Education', value: 'Qena National University (2023 – 2027)' },
    ],
  },

  skills: {
    index: '02',
    eyebrow: 'Skills',
    title: 'Technical Stack & Capabilities',
    description:
      'Core technologies, tooling, and engineering concepts used across delivered React and TypeScript projects.',
    groups: [
      {
        id: 'languages',
        category: 'Languages',
        items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
      },
      {
        id: 'frameworks',
        category: 'Frameworks & Libraries',
        items: ['React 19', 'React.js', 'React Router', 'Zustand', 'Motion (Framer Motion)'],
      },
      {
        id: 'styling',
        category: 'Styling & UI',
        items: ['Tailwind CSS', 'Tailwind v4', 'Responsive Design', 'Arabic RTL / English LTR'],
      },
      {
        id: 'api-data',
        category: 'API & Data',
        items: ['TanStack Query (React Query)', 'Supabase'],
      },
      {
        id: 'tools-deployment',
        category: 'Tools & Deployment',
        items: ['Vite', 'Vercel', 'GitHub', 'Custom Domains, DNS & HTTPS'],
      },
      {
        id: 'core-concepts',
        category: 'Core Concepts',
        items: [
          'Single-Page Applications',
          'Multi-Tenant SaaS',
          'Role-Based Access Control (RBAC)',
          'Mobile-First Design',
          'Semantic HTML & Accessibility',
          'Admin CMS & Dashboards',
          'POS Systems',
        ],
      },
    ] satisfies SkillGroup[],
  },

  projects: {
    index: '03',
    eyebrow: 'Projects',
    title: 'Delivered Work',
    description:
      'Selected client and production web applications built and deployed end to end.',
    liveButtonLabel: 'Live',
    previewButtonLabel: 'Preview',
    closePreviewLabel: 'Close preview',
    featuredLabel: 'Featured',
    placeholderLabel: 'Project Preview',
    items: [
      {
        id: 'atechier',
        title: 'Atechier',
        description:
          'Bilingual (Arabic RTL / English LTR) agency website and admin CMS dashboard for a Jeddah-based agency.',
        tech: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind v4', 'Supabase', 'Vercel'],
        liveUrl: 'https://www.atechier.com/',
        image: '/projects/atechier.jpg',
        imageAlt: 'Atechier bilingual agency website preview',
        imagePosition: 'top',
      },
      {
        id: 'sales-inventory-saas',
        title: 'Sales & Inventory Management System',
        description:
          'Multi-tenant, multi-branch SaaS covering products, inventory, sales, purchases, customers, suppliers, POS, RBAC, and analytics dashboards.',
        tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'TanStack Query', 'Zustand'],
        liveUrl: 'https://ali-abdelkader-system.vercel.app/login',
        image: '/projects/sales-inventory.png',
        imageAlt: 'Sales and Inventory Management System login screen preview',
        imagePosition: 'center',
      },
      {
        id: 'bayyina',
        title: 'BAYYINA',
        description:
          'Corporate website with full project development and deployment including custom domain, DNS, and HTTPS.',
        tech: ['React', 'Vite', 'Vercel'],
        liveUrl: 'https://www.bayina.org/',
        image: '/projects/bayyina.jpg',
        imageAlt: 'BAYYINA corporate website preview',
        imagePosition: 'top',
      },
      {
        id: 'juice-time',
        title: 'Juice Time',
        description:
          'Mobile-first QR digital menu featuring ~250–300 products with full Arabic RTL support.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind'],
        liveUrl: 'https://juice-time-menu.vercel.app/',
        image: '/projects/juice-time.jpg',
        imageAlt: 'Juice Time Arabic RTL mobile digital menu preview',
        imagePosition: 'top',
      },
      {
        id: 'al-sadeq',
        title: 'Al-Sadeq Educational Platform',
        description:
          'Learning management system serving ~500 students with dashboards, video lessons, exams, and QR attendance.',
        tech: ['React', 'TypeScript', 'Tailwind', 'React Query'],
        liveUrl: 'https://elsadek-platform.pages.dev/login',
        image: '/projects/al-sadeq.jpg',
        imageAlt: 'Al-Sadeq Educational Platform login interface preview',
        imagePosition: 'center',
      },
    ] satisfies ProjectItem[],
  },

  experience: {
    index: '04',
    eyebrow: 'Experience',
    title: 'Work History',
    items: [
      {
        id: 'freelance-frontend',
        role: 'Freelance Front-End Developer (React.js)',
        organization: 'Self-Employed',
        workMode: 'Remote',
        period: '2024 – Present',
        summary:
          'Delivering production front-end applications for clients across agency, SaaS, corporate, hospitality, and education domains.',
        highlights: [
          'Built bilingual Arabic RTL / English LTR websites, admin CMS dashboards, and mobile-first QR menus.',
          'Developed multi-tenant, multi-branch SaaS interfaces with RBAC, POS workflows, and analytics dashboards.',
          'Handled end-to-end deployment workflows including Vercel hosting, custom domains, DNS configuration, and HTTPS.',
        ],
      },
    ] satisfies ExperienceItem[],
  },

  achievements: {
    index: '05',
    eyebrow: 'Achievements',
    title: 'Recognition & Hackathons',
    items: [
      {
        id: 'dom-dom-hackathon',
        placement: '2nd Place',
        title: 'DOM DOM Hackathon',
        date: 'Apr 15–21, 2026',
        organizers: 'IEEE SVU SB Community · Creativa Hub Qena · Dandara Creativity',
        summary: 'Built a web-based POS system collaboratively with a team.',
        prize: '~EGP 10,000 Prize',
      },
    ] satisfies AchievementItem[],
  },

  credentials: {
    index: '06',
    eyebrow: 'Certifications & Education',
    title: 'Training & Academic Background',
    certificationsHeading: 'Certification',
    educationHeading: 'Education',
    certifications: [
      {
        id: 'netarabia',
        title: 'Web Development Training',
        issuer: 'Netarabia',
        date: 'Aug 26 – Sep 20, 2026',
      },
    ] satisfies CertificationItem[],
    education: [
      {
        id: 'qena-national-university',
        faculty: 'Faculty of Computers and Artificial Intelligence',
        university: 'Qena National University',
        period: '2023 – 2027 (expected)',
      },
    ] satisfies EducationItem[],
  },

  contact: {
    index: '07',
    eyebrow: 'Contact',
    title: 'Let’s Work Together',
    description:
      'Available for front-end and React development projects. Reach out directly via email or connect on GitHub and LinkedIn.',
    emailCtaLabel: 'Send Email',
    copyEmailLabel: 'Copy Email',
    copiedEmailLabel: 'Email Copied',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    links: [
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:mahmoudazaab034@gmail.com',
        displayValue: 'mahmoudazaab034@gmail.com',
      },
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/Mahmoud3zb',
        displayValue: 'github.com/Mahmoud3zb',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/mahmoud-3zb/',
        displayValue: 'linkedin.com/in/mahmoud-3zb',
      },
    ] satisfies SocialLink[],
  },

  footer: {
    copyrightName: 'Mahmoud Azab Mohamed',
    rightsText: 'All rights reserved.',
    backToTopLabel: 'Back to top',
  },
} as const;

