export type Locale = 'en' | 'ar';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'email' | 'whatsapp' | 'github' | 'linkedin';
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
  role: string;
  year: string;
  description: string;
  highlights: string[];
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
  languages: string;
}

export interface PortfolioContent {
  meta: {
    brandMonogram: string;
    brandName: string;
    skipToContent: string;
    mobileMenuOpenLabel: string;
    mobileMenuCloseLabel: string;
    primaryNavLabel: string;
    languageToggleLabel: string;
    switchToLabel: string;
    cvDownloadLabel: string;
    cvFilePath: string;
    cvFileName: string;
  };
  nav: NavItem[];
  profile: {
    name: string;
    title: string;
    location: string;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    availabilityLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    signatureAccent: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    cvCtaLabel: string;
    facts: { label: string; value: string }[];
  };
  about: {
    index: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  skills: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    groups: SkillGroup[];
  };
  projects: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    liveButtonLabel: string;
    previewButtonLabel: string;
    closePreviewLabel: string;
    featuredLabel: string;
    placeholderLabel: string;
    caseStudyRoleLabel: string;
    caseStudyHighlightsLabel: string;
    caseStudyStackLabel: string;
    items: ProjectItem[];
  };
  experience: {
    index: string;
    eyebrow: string;
    title: string;
    items: ExperienceItem[];
  };
  achievements: {
    index: string;
    eyebrow: string;
    title: string;
    items: AchievementItem[];
  };
  credentials: {
    index: string;
    eyebrow: string;
    title: string;
    certificationsHeading: string;
    educationHeading: string;
    languagesLabel: string;
    certifications: CertificationItem[];
    education: EducationItem[];
  };
  contact: {
    index: string;
    eyebrow: string;
    title: string;
    description: string;
    emailCtaLabel: string;
    whatsappCtaLabel: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    form: {
      heading: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      successWebhookMessage: string;
      successFallbackMessage: string;
      errorMessage: string;
      validationMessage: string;
    };
    links: SocialLink[];
  };
  footer: {
    copyrightName: string;
    rightsText: string;
    backToTopLabel: string;
  };
}

const CV_PATH = '/Mahmoud%20Azab%20CV.pdf';
const CV_FILENAME = 'Mahmoud-Azab-Mohamed-CV.pdf';
const PHONE_DISPLAY = '+20 100 648 8707';
const PHONE_HREF = 'tel:+201006488707';
const WHATSAPP_HREF = 'https://wa.me/201006488707';

const enContent: PortfolioContent = {
  meta: {
    brandMonogram: 'MA',
    brandName: 'Mahmoud Azab',
    skipToContent: 'Skip to main content',
    mobileMenuOpenLabel: 'Open navigation menu',
    mobileMenuCloseLabel: 'Close navigation menu',
    primaryNavLabel: 'Primary navigation',
    languageToggleLabel: 'Switch language to Arabic',
    switchToLabel: 'AR',
    cvDownloadLabel: 'CV',
    cvFilePath: CV_PATH,
    cvFileName: CV_FILENAME,
  },

  nav: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'achievements', label: 'Achievements', href: '#achievements' },
    { id: 'credentials', label: 'Education', href: '#credentials' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  profile: {
    name: 'Mahmoud Azab Mohamed',
    title: 'Front-End Developer | React Developer',
    location: 'Cairo, Egypt',
    email: 'mahmoudazaab034@gmail.com',
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    whatsappHref: WHATSAPP_HREF,
    availabilityLabel: 'Freelance Front-End Developer (React.js) · Remote',
  },

  hero: {
    eyebrow: 'Front-End Developer | React Developer',
    headline: 'Mahmoud Azab Mohamed',
    signatureAccent: 'محمود عزب',
    subheadline:
      'Front-End Developer specializing in React.js and TypeScript with 2+ years of freelance experience delivering production web applications: a Learning Management System, a multi-tenant SaaS dashboard, a bilingual CMS agency website, a corporate website, and a QR-code digital menu.',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in Touch',
      href: '#contact',
    },
    cvCtaLabel: 'Download CV',
    facts: [
      { label: 'Location', value: 'Cairo, Egypt' },
      { label: 'Experience', value: '2+ Years · Remote Freelance (React.js)' },
      { label: 'Achievement', value: '2nd Place · DOM DOM Hackathon 2026' },
    ],
  },

  about: {
    index: '01',
    eyebrow: 'About',
    title: 'Focused on clean interfaces and production delivery.',
    paragraphs: [
      'I am Mahmoud Azab Mohamed, a Front-End Developer specializing in React.js and TypeScript based in Cairo, Egypt, with 2+ years of freelance experience building production web applications.',
      'I focus on building responsive, reusable interfaces, integrating RESTful APIs, managing state with TanStack Query (React Query) and Zustand, and implementing Arabic RTL / English LTR layouts. Currently studying at the Faculty of Computers and Artificial Intelligence, Qena National University (2023 – 2027, expected).',
    ],
    highlights: [
      { label: 'Base', value: 'Cairo, Egypt' },
      { label: 'Experience', value: '2024 – Present (2+ Years Freelance)' },
      { label: 'Delivered Work', value: '5 Production Web Projects' },
      { label: 'Education', value: 'Qena National University (2023 – 2027)' },
    ],
  },

  skills: {
    index: '02',
    eyebrow: 'Skills',
    title: 'Technical Stack & Capabilities',
    description:
      'Core languages, frameworks, API tools, deployment workflows, and engineering concepts from delivered projects.',
    groups: [
      {
        id: 'languages',
        category: 'Languages',
        items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
      },
      {
        id: 'frameworks',
        category: 'Frameworks & Libraries',
        items: [
          'React.js',
          'React Router',
          'Next.js',
          'Redux',
          'TanStack Query (React Query)',
          'Zustand',
        ],
      },
      {
        id: 'styling',
        category: 'Styling & UI',
        items: [
          'Tailwind CSS',
          'Responsive Web Design',
          'Mobile-First Design',
          'Arabic RTL / English LTR',
          'PostCSS',
        ],
      },
      {
        id: 'api-data',
        category: 'API & Data',
        items: [
          'RESTful APIs',
          'REST API Integration',
          'Axios',
          'JSON',
          'Supabase (Auth, PostgreSQL, Storage)',
        ],
      },
      {
        id: 'tools-deployment',
        category: 'Tools & Deployment',
        items: [
          'Git',
          'GitHub',
          'Vite',
          'npm',
          'Postman',
          'Figma',
          'Vercel',
          'DNS',
          'Custom Domains',
          'HTTPS/SSL',
        ],
      },
      {
        id: 'core-concepts',
        category: 'Core Concepts',
        items: [
          'Component-Based Architecture',
          'Reusable Components',
          'State Management',
          'Dashboard Development',
          'RBAC',
          'SEO (JSON-LD)',
          'UI/UX',
        ],
      },
    ],
  },

  projects: {
    index: '03',
    eyebrow: 'Projects',
    title: 'Delivered Work',
    description:
      'Production client applications built and deployed end to end. Open any project for the full case study breakdown.',
    liveButtonLabel: 'Live',
    previewButtonLabel: 'Case Study',
    closePreviewLabel: 'Close project case study',
    featuredLabel: 'Featured',
    placeholderLabel: 'Project Preview',
    caseStudyRoleLabel: 'Scope & Role',
    caseStudyHighlightsLabel: 'Key Deliverables',
    caseStudyStackLabel: 'Tech Stack',
    items: [
      {
        id: 'atechier',
        title: 'Atechier',
        role: 'Agency Website & CMS Dashboard',
        year: '2026',
        description:
          'Bilingual (Arabic RTL / English LTR) agency website and admin CMS dashboard for a Jeddah-based digital agency.',
        highlights: [
          'Delivered the bilingual (Arabic RTL / English LTR) website and admin CMS dashboard for a Jeddah-based digital agency.',
          'Built a synchronized CMS for site content, services, portfolio, client requests (CRM), testimonials, and PDF contracts.',
          'Implemented client-side WebP image compression and SEO setup: JSON-LD structured data, dynamic meta tags, sitemap.xml, robots.txt, and llms.txt.',
          'Integrated Supabase (Auth, PostgreSQL, Storage) and managed shared state with React Context.',
        ],
        tech: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS v4', 'Supabase', 'Vercel'],
        liveUrl: 'https://www.atechier.com/',
        image: '/projects/atechier.jpg',
        imageAlt: 'Atechier bilingual agency website preview',
        imagePosition: 'top',
      },
      {
        id: 'sales-inventory-saas',
        title: 'Sales & Inventory Management System',
        role: 'Multi-Tenant SaaS Platform',
        year: '2026',
        description:
          'Multi-tenant, multi-branch SaaS for SMBs and retail stores covering inventory, sales, purchases, POS, RBAC, and analytics dashboards.',
        highlights: [
          'Delivered the front end of a multi-tenant, multi-branch SaaS platform for SMBs and retail stores.',
          'Developed interfaces for products, categories, inventory, stock, sales, purchases, customers, and suppliers.',
          'Implemented the Point of Sale (POS) interface, RBAC-based views, analytics dashboards, and reports.',
        ],
        tech: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'RESTful APIs'],
        liveUrl: 'https://ali-abdelkader-system.vercel.app/login',
        image: '/projects/sales-inventory.png',
        imageAlt: 'Sales and Inventory Management System login screen preview',
        imagePosition: 'center',
      },
      {
        id: 'bayyina',
        title: 'BAYYINA',
        role: 'Corporate Website & Deployment',
        year: '2026',
        description:
          'Corporate website with full project development and production deployment including custom domain, DNS records, and HTTPS/SSL.',
        highlights: [
          'Handled full project development with React.js and Vite, from implementation to production release.',
          'Deployed on Vercel and configured the custom domain, DNS records, and HTTPS/SSL.',
        ],
        tech: ['React.js', 'Vite', 'Vercel', 'DNS Configuration'],
        liveUrl: 'https://www.bayina.org/',
        image: '/projects/bayyina.jpg',
        imageAlt: 'BAYYINA corporate website preview',
        imagePosition: 'top',
      },
      {
        id: 'juice-time',
        title: 'Juice Time',
        role: 'Mobile-First QR Digital Menu',
        year: '2026',
        description:
          'Mobile-first QR digital menu presenting 250–300 products with category navigation and full Arabic RTL layout.',
        highlights: [
          'Delivered a mobile-first digital menu presenting 250–300 products with category navigation and product listings.',
          'Built reusable components with Arabic RTL layout and TypeScript-typed catalog data, optimized for mobile.',
        ],
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3', 'PostCSS'],
        liveUrl: 'https://juice-time-menu.vercel.app/',
        image: '/projects/juice-time.jpg',
        imageAlt: 'Juice Time Arabic RTL mobile digital menu preview',
        imagePosition: 'top',
      },
      {
        id: 'al-sadeq',
        title: 'Al-Sadeq Educational Platform',
        role: 'Learning Management System (LMS)',
        year: '2024 – 2025',
        description:
          'Learning management system serving ~500 students with dashboards, video lessons, exams, subscriptions, and QR attendance.',
        highlights: [
          'Delivered an LMS serving approximately 500 students, with responsive student and teacher dashboards.',
          'Integrated RESTful APIs using React Query for data fetching, caching, and state management.',
          'Created video-lesson interfaces with sequential unlocking, progress tracking, quizzes, exams, and results views.',
          'Added subscription and access-code workflows, QR-code attendance, and student/group management.',
        ],
        tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'React Query', 'RESTful APIs'],
        liveUrl: 'https://elsadek-platform.pages.dev/login',
        image: '/projects/al-sadeq.jpg',
        imageAlt: 'Al-Sadeq Educational Platform login interface preview',
        imagePosition: 'center',
      },
    ],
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
        workMode: 'Remote – Cairo, Egypt',
        period: '2024 – Present',
        summary:
          'Delivering production front-end applications for clients across agency, SaaS, corporate, hospitality, and education domains.',
        highlights: [
          'Built bilingual Arabic RTL / English LTR websites, synchronized admin CMS dashboards, and mobile-first QR menus.',
          'Developed multi-tenant, multi-branch SaaS interfaces with POS workflows, RBAC-based views, and analytics dashboards.',
          'Delivered an LMS serving ~500 students with RESTful API integration via React Query, sequential video lessons, exams, and QR attendance.',
          'Handled end-to-end deployment on Vercel including custom domains, DNS records, HTTPS/SSL, and SEO (JSON-LD).',
        ],
      },
    ],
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
        date: 'Apr 15 – 21, 2026',
        organizers: 'IEEE SVU SB Community, Qena · Creativa Hub Qena · Dandara Creativity',
        summary:
          'Built a web-based Point of Sale (POS) system as part of a team and won second place.',
        prize: '~EGP 10,000 Prize',
      },
    ],
  },

  credentials: {
    index: '06',
    eyebrow: 'Certifications & Education',
    title: 'Training & Academic Background',
    certificationsHeading: 'Certification',
    educationHeading: 'Education',
    languagesLabel: 'Languages',
    certifications: [
      {
        id: 'netarabia',
        title: 'Web Development Training — Certificate of Completion',
        issuer: 'Netarabia',
        date: 'Aug 26 – Sep 20, 2026',
      },
    ],
    education: [
      {
        id: 'qena-national-university',
        faculty: 'Faculty of Computers and Artificial Intelligence',
        university: 'Qena National University',
        period: '2023 – 2027 (Expected)',
        languages: 'Arabic (Native) · English (Excellent conversational proficiency)',
      },
    ],
  },

  contact: {
    index: '07',
    eyebrow: 'Contact',
    title: 'Let’s Work Together',
    description:
      'Available for front-end and React development projects. Reach out directly via WhatsApp, email, or connect on GitHub and LinkedIn.',
    emailCtaLabel: 'Send Email',
    whatsappCtaLabel: 'WhatsApp',
    copyEmailLabel: 'Copy Email',
    copiedEmailLabel: 'Email Copied',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    form: {
      heading: 'Send a Direct Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Ahmed Hassan',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Tell me about your project, timeline, or role...',
      submitLabel: 'Send Message',
      submittingLabel: 'Sending...',
      successWebhookMessage: 'Message sent successfully. I will get back to you soon.',
      successFallbackMessage: 'Opening your email app with your message pre-filled.',
      errorMessage: 'Could not send right now. Please reach out via WhatsApp or email directly.',
      validationMessage: 'Please fill in your name, a valid email, and your message.',
    },
    links: [
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        href: WHATSAPP_HREF,
        displayValue: PHONE_DISPLAY,
      },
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
    ],
  },

  footer: {
    copyrightName: 'Mahmoud Azab Mohamed',
    rightsText: 'All rights reserved.',
    backToTopLabel: 'Back to top',
  },
};

const arContent: PortfolioContent = {
  meta: {
    brandMonogram: 'MA',
    brandName: 'محمود عزب',
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    mobileMenuOpenLabel: 'فتح قائمة التنقل',
    mobileMenuCloseLabel: 'إغلاق قائمة التنقل',
    primaryNavLabel: 'التنقل الرئيسي',
    languageToggleLabel: 'التبديل إلى اللغة الإنجليزية',
    switchToLabel: 'EN',
    cvDownloadLabel: 'السيرة الذاتية',
    cvFilePath: CV_PATH,
    cvFileName: CV_FILENAME,
  },

  nav: [
    { id: 'about', label: 'نبذة عني', href: '#about' },
    { id: 'skills', label: 'المهارات', href: '#skills' },
    { id: 'projects', label: 'المشاريع', href: '#projects' },
    { id: 'experience', label: 'الخبرة', href: '#experience' },
    { id: 'achievements', label: 'الإنجازات', href: '#achievements' },
    { id: 'credentials', label: 'التعليم', href: '#credentials' },
    { id: 'contact', label: 'تواصل معي', href: '#contact' },
  ],

  profile: {
    name: 'محمود عزب محمد',
    title: 'مطوّر واجهات أمامية | مطوّر React',
    location: 'القاهرة، مصر',
    email: 'mahmoudazaab034@gmail.com',
    phoneDisplay: PHONE_DISPLAY,
    phoneHref: PHONE_HREF,
    whatsappHref: WHATSAPP_HREF,
    availabilityLabel: 'مطوّر واجهات أمامية مستقل (React.js) · عن بُعد',
  },

  hero: {
    eyebrow: 'مطوّر واجهات أمامية | مطوّر React',
    headline: 'محمود عزب محمد',
    signatureAccent: 'Mahmoud Azab',
    subheadline:
      'مطوّر واجهات أمامية متخصص في React.js و TypeScript بخبرة تتجاوز عامين في العمل الحر وتسليم تطبيقات ويب إنتاجية: منصة تعليمية (LMS)، ونظام SaaS متعدد الفروع، وموقع وكالة ثنائي اللغة مع لوحة CMS، وموقع شركات، ومنيو رقمي بـ QR.',
    primaryCta: {
      label: 'تصفّح المشاريع',
      href: '#projects',
    },
    secondaryCta: {
      label: 'تواصل معي',
      href: '#contact',
    },
    cvCtaLabel: 'تحميل السيرة الذاتية',
    facts: [
      { label: 'الموقع', value: 'القاهرة، مصر' },
      { label: 'الخبرة', value: '+2 سنوات · عمل حر عن بُعد (React.js)' },
      { label: 'إنجاز بارز', value: 'المركز الثاني · هاكاثون DOM DOM 2026' },
    ],
  },

  about: {
    index: '01',
    eyebrow: 'نبذة عني',
    title: 'تركيز على جودة الواجهات والتسليم الإنتاجي.',
    paragraphs: [
      'أنا محمود عزب محمد، مطوّر واجهات أمامية متخصص في React.js و TypeScript ومقيم في القاهرة، مصر، بخبرة تتجاوز عامين في العمل الحر وتسليم تطبيقات ويب فعلية للعملاء.',
      'أركّز على بناء واجهات متجاوبة وقابلة لإعادة الاستخدام، وربط RESTful APIs، وإدارة الحالة باستخدام TanStack Query و Zustand، وتنفيذ تصميمات ثنائية اللغة (عربي RTL / إنجليزي LTR). طالب حالياً بكلية الحاسبات والذكاء الاصطناعي، جامعة قنا الأهلية (2023 – 2027 متوقع).',
    ],
    highlights: [
      { label: 'المقر', value: 'القاهرة، مصر' },
      { label: 'الخبرة', value: '2024 – حتى الآن (+2 سنوات عمل حر)' },
      { label: 'الأعمال المُسلّمة', value: '5 مشاريع ويب إنتاجية' },
      { label: 'التعليم', value: 'جامعة قنا الأهلية (2023 – 2027)' },
    ],
  },

  skills: {
    index: '02',
    eyebrow: 'المهارات',
    title: 'المهارات والأدوات التقنية',
    description:
      'اللغات وأُطر العمل وأدوات الربط والنشر والمفاهيم الهندسية المستخدمة في المشاريع المُسلّمة.',
    groups: [
      {
        id: 'languages',
        category: 'اللغات',
        items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
      },
      {
        id: 'frameworks',
        category: 'أُطر العمل والمكتبات',
        items: [
          'React.js',
          'React Router',
          'Next.js',
          'Redux',
          'TanStack Query (React Query)',
          'Zustand',
        ],
      },
      {
        id: 'styling',
        category: 'التنسيق وواجهات المستخدم',
        items: [
          'Tailwind CSS',
          'Responsive Web Design',
          'Mobile-First Design',
          'Arabic RTL / English LTR',
          'PostCSS',
        ],
      },
      {
        id: 'api-data',
        category: 'البيانات والـ APIs',
        items: [
          'RESTful APIs',
          'REST API Integration',
          'Axios',
          'JSON',
          'Supabase (Auth, PostgreSQL, Storage)',
        ],
      },
      {
        id: 'tools-deployment',
        category: 'الأدوات والنشر',
        items: [
          'Git',
          'GitHub',
          'Vite',
          'npm',
          'Postman',
          'Figma',
          'Vercel',
          'DNS',
          'Custom Domains',
          'HTTPS/SSL',
        ],
      },
      {
        id: 'core-concepts',
        category: 'المفاهيم الأساسية',
        items: [
          'Component-Based Architecture',
          'Reusable Components',
          'State Management',
          'Dashboard Development',
          'RBAC',
          'SEO (JSON-LD)',
          'UI/UX',
        ],
      },
    ],
  },

  projects: {
    index: '03',
    eyebrow: 'المشاريع',
    title: 'الأعمال المُسلّمة',
    description:
      'تطبيقات ويب ومواقع إنتاجية تم تطويرها ونشرها بالكامل. اضغط على «تفاصيل المشروع» لاستعراض المعاينة وأبرز ما تم تنفيذه.',
    liveButtonLabel: 'معاينة مباشرة',
    previewButtonLabel: 'تفاصيل المشروع',
    closePreviewLabel: 'إغلاق تفاصيل المشروع',
    featuredLabel: 'مشروع مميز',
    placeholderLabel: 'معاينة المشروع',
    caseStudyRoleLabel: 'النطاق والدور',
    caseStudyHighlightsLabel: 'أبرز ما تم تنفيذه',
    caseStudyStackLabel: 'التقنيات المستخدمة',
    items: [
      {
        id: 'atechier',
        title: 'Atechier (أتيكير)',
        role: 'موقع وكالة رقمية ولوحة إدارة محتوى (CMS)',
        year: '2026',
        description:
          'موقع وكالة ثنائي اللغة (عربي RTL / إنجليزي LTR) ولوحة إدارة محتوى متكاملة لوكالة رقمية في جدة.',
        highlights: [
          'تسليم موقع ثنائي اللغة (عربي RTL / إنجليزي LTR) ولوحة تحكم CMS لوكالة رقمية في جدة.',
          'بناء نظام CMS متزامن لإدارة محتوى الموقع، الخدمات، الأعمال، طلبات العملاء (CRM)، التقييمات، وعقود PDF.',
          'تنفيذ ضغط الصور إلى WebP من جهة العميل وإعداد SEO متكامل: JSON-LD، ووسوم Meta ديناميكية، وsitemap.xml وrobots.txt وllms.txt.',
          'ربط Supabase (المصادقة، PostgreSQL، التخزين) وإدارة الحالة المشتركة عبر React Context.',
        ],
        tech: ['React 19', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS v4', 'Supabase', 'Vercel'],
        liveUrl: 'https://www.atechier.com/',
        image: '/projects/atechier.jpg',
        imageAlt: 'معاينة موقع وكالة أتيكير ثنائي اللغة',
        imagePosition: 'top',
      },
      {
        id: 'sales-inventory-saas',
        title: 'نظام إدارة المبيعات والمخزون (SaaS)',
        role: 'منصة SaaS متعددة المستأجرين والفروع',
        year: '2026',
        description:
          'نظام SaaS متعدد المستأجرين والفروع للمتاجر والشركات الصغيرة يشمل المنتجات، المخزون، المبيعات، المشتريات، نقطة البيع POS، الصلاحيات، والتحليلات.',
        highlights: [
          'تطوير الواجهة الأمامية لمنصة SaaS متعددة المستأجرين والفروع للشركات الصغيرة ومتاجر التجزئة.',
          'بناء واجهات المنتجات، التصنيفات، الجرد، المخزون، المبيعات، المشتريات، العملاء، والموردين.',
          'تنفيذ شاشة نقطة البيع (POS)، وعرض الصلاحيات (RBAC)، ولوحات التحليلات والتقارير.',
        ],
        tech: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'RESTful APIs'],
        liveUrl: 'https://ali-abdelkader-system.vercel.app/login',
        image: '/projects/sales-inventory.png',
        imageAlt: 'معاينة شاشة تسجيل الدخول لنظام إدارة المبيعات والمخزون',
        imagePosition: 'center',
      },
      {
        id: 'bayyina',
        title: 'BAYYINA (بيّنة)',
        role: 'موقع شركات — تطوير ونشر كامل',
        year: '2026',
        description:
          'موقع شركات متكامل مع التطوير الكامل والنشر على Vercel وضبط الدومين المخصص وسجلات DNS وشهادة HTTPS/SSL.',
        highlights: [
          'تنفيذ التطوير الكامل للموقع باستخدام React.js و Vite من البناء وحتى الإطلاق الإنتاجي.',
          'النشر على Vercel وضبط الدومين المخصص وسجلات الـ DNS وتفعيل HTTPS/SSL.',
        ],
        tech: ['React.js', 'Vite', 'Vercel', 'DNS Configuration'],
        liveUrl: 'https://www.bayina.org/',
        image: '/projects/bayyina.jpg',
        imageAlt: 'معاينة موقع شركة بيّنة',
        imagePosition: 'top',
      },
      {
        id: 'juice-time',
        title: 'Juice Time (عصير تايم)',
        role: 'منيو رقمي بـ QR مصمّم للموبايل أولاً',
        year: '2026',
        description:
          'منيو رقمي مصمّم للموبايل أولاً يعرض 250–300 منتج مع تنقّل بالتصنيفات ودعم كامل للغة العربية RTL.',
        highlights: [
          'تسليم منيو رقمي سريع للموبايل يعرض 250–300 منتج مع تصنيفات واضحة وقوائم منتجات.',
          'بناء مكونات قابلة لإعادة الاستخدام بتخطيط عربي RTL وبيانات كتالوج معرّفة بـ TypeScript.',
        ],
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3', 'PostCSS'],
        liveUrl: 'https://juice-time-menu.vercel.app/',
        image: '/projects/juice-time.jpg',
        imageAlt: 'معاينة المنيو الرقمي لعصير تايم',
        imagePosition: 'top',
      },
      {
        id: 'al-sadeq',
        title: 'منصة الصادق التعليمية',
        role: 'نظام إدارة تعلّم (LMS)',
        year: '2024 – 2025',
        description:
          'منصة تعليمية تخدم نحو 500 طالب وتضم لوحات تحكم للطلاب والمدرسين ودروس فيديو واختبارات وحضور بـ QR.',
        highlights: [
          'تسليم منصة تعليمية تخدم نحو 500 طالب مع لوحات تحكم متجاوبة للطلاب والمدرسين.',
          'ربط RESTful APIs باستخدام React Query لجلب البيانات والتخزين المؤقت وإدارة الحالة.',
          'تطوير واجهات دروس الفيديو بالفتح التسلسلي، وتتبع التقدّم، والاختبارات، والامتحانات، وعرض النتائج.',
          'إضافة تدفقات الاشتراكات وأكواد التفعيل، وتسجيل الحضور بـ QR، وإدارة الطلاب والمجموعات.',
        ],
        tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'React Query', 'RESTful APIs'],
        liveUrl: 'https://elsadek-platform.pages.dev/login',
        image: '/projects/al-sadeq.jpg',
        imageAlt: 'معاينة شاشة تسجيل الدخول لمنصة الصادق التعليمية',
        imagePosition: 'center',
      },
    ],
  },

  experience: {
    index: '04',
    eyebrow: 'الخبرة العملية',
    title: 'المسار المهني',
    items: [
      {
        id: 'freelance-frontend',
        role: 'مطوّر واجهات أمامية مستقل (React.js)',
        organization: 'عمل حر',
        workMode: 'عن بُعد – القاهرة، مصر',
        period: '2024 – حتى الآن',
        summary:
          'تطوير وتسليم تطبيقات واجهات أمامية إنتاجية لعملاء في مجالات الوكالات الرقمية، وأنظمة الـ SaaS، ومواقع الشركات، والمطاعم، والتعليم.',
        highlights: [
          'بناء مواقع ثنائية اللغة (عربي RTL / إنجليزي LTR)، ولوحات إدارة محتوى متزامنة (CMS)، ومنيوهات QR للموبايل.',
          'تطوير واجهات منصات SaaS متعددة المستأجرين والفروع مع شاشات POS وصلاحيات RBAC ولوحات تحليلات.',
          'تسليم منصة تعليمية تخدم ~500 طالب بربط RESTful APIs عبر React Query ودروس فيديو تسلسلية وحضور QR.',
          'إدارة النشر الكامل على Vercel بما يشمل الدومينات المخصصة وسجلات DNS وHTTPS/SSL وإعدادات الـ SEO.',
        ],
      },
    ],
  },

  achievements: {
    index: '05',
    eyebrow: 'الإنجازات',
    title: 'الجوائز والهاكاثونات',
    items: [
      {
        id: 'dom-dom-hackathon',
        placement: 'المركز الثاني',
        title: 'هاكاثون DOM DOM',
        date: '15 – 21 أبريل 2026',
        organizers: 'مجتمع IEEE SVU SB بقنا · Creativa Hub Qena · Dandara Creativity',
        summary:
          'بناء نظام نقطة بيع (POS) عبر الويب ضمن فريق والفوز بالمركز الثاني.',
        prize: 'جائزة ~10,000 جنيه مصري',
      },
    ],
  },

  credentials: {
    index: '06',
    eyebrow: 'الشهادات والتعليم',
    title: 'التدريب والخلفية الأكاديمية',
    certificationsHeading: 'الشهادات والتدريب',
    educationHeading: 'التعليم',
    languagesLabel: 'اللغات',
    certifications: [
      {
        id: 'netarabia',
        title: 'تدريب تطوير الويب — شهادة إتمام',
        issuer: 'Netarabia',
        date: '26 أغسطس – 20 سبتمبر 2026',
      },
    ],
    education: [
      {
        id: 'qena-national-university',
        faculty: 'كلية الحاسبات والذكاء الاصطناعي',
        university: 'جامعة قنا الأهلية',
        period: '2023 – 2027 (متوقع)',
        languages: 'العربية (اللغة الأم) · الإنجليزية (إجادة ممتازة للمحادثة)',
      },
    ],
  },

  contact: {
    index: '07',
    eyebrow: 'تواصل معي',
    title: 'لنبدأ العمل معاً',
    description:
      'متاح لمشاريع تطوير الواجهات الأمامية و React. تواصل معي مباشرة عبر واتساب أو البريد الإلكتروني، أو عبر GitHub و LinkedIn.',
    emailCtaLabel: 'إرسال بريد إلكتروني',
    whatsappCtaLabel: 'واتساب',
    copyEmailLabel: 'نسخ البريد',
    copiedEmailLabel: 'تم النسخ',
    phoneLabel: 'الهاتف',
    locationLabel: 'الموقع',
    form: {
      heading: 'ابعت رسالة مباشرة',
      nameLabel: 'الاسم',
      namePlaceholder: 'مثال: أحمد حسن',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'تفاصيل المشروع أو الرسالة',
      messagePlaceholder: 'احكيلي عن مشروعك أو الفرصة المتاحة...',
      submitLabel: 'إرسال الرسالة',
      submittingLabel: 'جاري الإرسال...',
      successWebhookMessage: 'تم إرسال رسالتك بنجاح! هتواصل معاك في أقرب وقت.',
      successFallbackMessage: 'تم فتح تطبيق البريد الإلكتروني برسالتك جاهزة للإرسال.',
      errorMessage: 'تعذّر الإرسال حالياً. يمكنك التواصل مباشرة عبر واتساب أو البريد الإلكتروني.',
      validationMessage: 'من فضلك اكتب اسمك وبريد إلكتروني صحيح والرسالة.',
    },
    links: [
      {
        id: 'whatsapp',
        label: 'واتساب',
        href: WHATSAPP_HREF,
        displayValue: PHONE_DISPLAY,
      },
      {
        id: 'email',
        label: 'البريد الإلكتروني',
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
    ],
  },

  footer: {
    copyrightName: 'محمود عزب محمد',
    rightsText: 'جميع الحقوق محفوظة.',
    backToTopLabel: 'العودة للأعلى',
  },
};

export const contentByLocale: Record<Locale, PortfolioContent> = {
  en: enContent,
  ar: arContent,
};
