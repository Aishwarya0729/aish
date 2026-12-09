export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string[];
  tags: string[];
  modalType?: 'instagram' | 'websites';
  actionLabel?: string;
  techStack?: {
    backend: string;
    frontend: string;
    database: string;
  };
}

export interface InstagramHandleItem {
  handle: string;
  brandName: string;
  category: string;
  highlights: string;
  profileUrl: string;
}

export interface BuiltWebsiteItem {
  name: string;
  category: string;
  description: string;
  tags: string[];
  liveUrl: string;
  embeddable: boolean;
  deliverables: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export const instagramHandles: InstagramHandleItem[] = [
  {
    handle: '@rocksfitness_bengaluru',
    brandName: 'Rocks Fitness Bengaluru',
    category: 'Fitness & Gym Brand',
    highlights: 'Reels Strategy • Community Engagement • Local Fitness Growth',
    profileUrl: 'https://www.instagram.com/rocksfitness_bengaluru',
  },
  {
    handle: '@parivarthanaschoolandpuclg',
    brandName: 'Parivarthana School & PU College',
    category: 'Education & Institution',
    highlights: 'Campus Updates • Event Coverage • Student & Parent Outreach',
    profileUrl: 'https://www.instagram.com/parivarthanaschoolandpuclg',
  },
  {
    handle: '@kauvery_hospitals_bangalore',
    brandName: 'Kauvery Hospitals Bangalore',
    category: 'Healthcare & Hospital Network',
    highlights: 'Healthcare Awareness • Doctor Campaigns • Brand Trust Content',
    profileUrl: 'https://www.instagram.com/kauvery_hospitals_bangalore',
  },
];

export const builtWebsites: BuiltWebsiteItem[] = [
  {
    name: 'The Footsteps',
    category: 'Business & Lifestyle Website',
    description:
      'Responsive custom website designed, structured, and optimized for seamless user navigation, brand storytelling, and search visibility.',
    tags: ['Web Design', 'Responsive UI', 'On-Page SEO'],
    liveUrl: 'https://thefootsteps.in/',
    embeddable: false,
    deliverables: [
      'Custom responsive layout & mobile-first navigation architecture',
      'On-page SEO structure, meta hierarchy & keyword-aligned copy',
      'Clean brand storytelling flow built for high visitor engagement',
    ],
  },
  {
    name: 'Pilates Hub',
    category: 'Fitness & Wellness Studio',
    description:
      'Modern wellness and studio web experience built with clean booking flow, service highlights, and mobile-first performance.',
    tags: ['Studio Website', 'Conversion UX', 'Performance'],
    liveUrl: 'https://www.pilateshub.in/',
    embeddable: true,
    deliverables: [
      'Streamlined class discovery & conversion-focused booking flow',
      'Wellness studio visual hierarchy & service highlight blocks',
      'Mobile-first performance optimization for fast studio inquiries',
    ],
  },
  {
    name: 'Bounce Here',
    category: 'Entertainment & Recreational Brand',
    description:
      'High-energy consumer-facing brand website engineered for fast load speed, engaging layout, and lead/booking conversions.',
    tags: ['Brand Website', 'Fast Load', 'Lead Gen'],
    liveUrl: 'https://www.bouncehere.com/',
    embeddable: false,
    deliverables: [
      'High-energy consumer layout tailored for instant brand appeal',
      'Fast-loading assets & clear lead/booking call-to-action paths',
      'Cross-device responsiveness tested across mobile and desktop',
    ],
  },
];

export const RESUME_DATA = {
  brand: 'Aishwarya.co',
  name: 'Aishwarya S A',
  firstNameUpper: 'AISHWARYA',
  title: 'Digital Marketing Specialist',
  location: 'Shravanabelagola, Hassan / Mysore, Karnataka',
  heroLeftCopy:
    'Results-driven Digital Marketing Specialist skilled in SEO, Meta & Google Ads, content optimization, and 35+ AI tools to drive measurable brand growth.',
  heroRightCopy:
    'Performance marketer & web builder. I combine data-driven ad campaigns, on-page SEO, and modern AI workflows to scale businesses online.',
  summary:
    'Results-driven and detail-oriented professional with experience in Digital Marketing, seeking an opportunity in a reputed organization to utilize skills and contribute to business growth. Skilled in SEO, social media marketing, content optimization, website analysis, and digital marketing strategies. Adaptable team player with strong problem-solving abilities and a passion for learning new technologies.',
  personalStrengths: [
    'Ability to work in a team efficiently',
    'Strong motivational and leadership skills',
    'Quick learner',
  ],
  interests: [
    'Learning New Technologies',
    'Singing',
    'Dancing',
    'Exploring new recipes and cooking',
  ],
  experience: [
    {
      role: 'Digital Marketing Executive / Specialist',
      company: 'Zonex Growth Agency',
      location: 'Mysore',
      duration: '07/2025 – 11/2026',
      highlights: [
        'Managed website optimization and social media marketing, improving brand visibility and engagement while supporting client onboarding and business growth.',
        'Led targeted Meta Ads & Google Ads campaigns to increase client lead generation, generating high-quality leads through precise audience targeting and conversion optimization.',
        'Led digital marketing initiatives including Google Ads, Meta Ads, SEO, and social media management to increase client acquisition, brand awareness, and business growth through data-driven strategies and campaign optimization.',
        'Designed and developed custom, responsive websites on WordPress and Shopify while executing on-page SEO strategies to enhance search rankings and user experience.',
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 'instagram-management',
      title: 'Instagram & Social Media Pages Managed',
      category: 'Social Media Management',
      summary: [
        'Managed end-to-end Instagram growth, content calendars, reels strategy, and brand engagement across multiple client pages.',
      ],
      tags: ['Instagram Growth', 'Content Calendars', 'Reels Strategy', 'Brand Engagement'],
      modalType: 'instagram',
      actionLabel: 'View Managed Instagram Pages →',
    },
    {
      id: 'custom-websites',
      title: 'Custom Websites Designed & Developed',
      category: 'Web Development',
      summary: [
        'Designed, developed, and deployed responsive business, e-commerce, and portfolio websites using WordPress, Shopify, and modern web stacks.',
      ],
      tags: ['WordPress', 'Shopify', 'Responsive Design', 'On-Page SEO'],
      modalType: 'websites',
      actionLabel: 'View Live Websites →',
    },
    {
      id: 'movie-ticket-booking',
      title: 'Movie Ticket Booking System',
      category: 'Full-Stack Web Application',
      summary: [
        'Developed a web-based management system to streamline movie ticket booking operations.',
      ],
      techStack: {
        backend: 'PHP',
        frontend: 'HTML',
        database: 'PostgreSQL',
      },
      tags: ['PHP', 'HTML', 'PostgreSQL', 'Management System'],
    },
  ] as ProjectItem[],
  instagramHandles,
  builtWebsites,
  skills: {
    digitalMarketing: [
      'Digital Marketing Strategies',
      'Website Development (WordPress, Shopify)',
      'Search Engine Optimization (SEO)',
      'Google Ads Management',
      'Social Media Management',
      'Analytical & Technical Skills',
      'Paid Advertising & Campaign Running',
      'Performance Marketing',
      'Communication',
    ],
    programmingAndWeb: ['PHP', 'CSS', 'Python', 'SQL', 'HTML'],
    tools: ['35+ AI Tools', 'VS Code', 'Code Blocks', 'PyCharm', 'Notepad++'],
    courses: [
      'Course on Digital Marketing (2025)',
      'Course on Artificial Intelligence (2025)',
      'Course on Performance Marketing and Poster Design (2025)',
    ],
    achievements: [
      'Participated and completed Artificial Intelligence Certification (2025).',
      'Successfully managed Google Ads and Meta Ads campaigns for lead generation and business growth.',
      'Improved website visibility through SEO strategies and content optimization.',
      'Developed and designed responsive websites using WordPress and Shopify.',
    ],
  },
  education: [
    {
      degree: 'Bachelor of Computer Science (BCA)',
      institution: 'JSS College of Arts, Commerce and Science, Ooty Road, Mysore',
      period: 'Sep 2022 – June 2025',
      scoreLabel: 'CGPA',
      scoreValue: '8.19 / 10',
    },
    {
      degree: 'Class XII (PUC)',
      institution: 'Mangalore PU College, Channarayapatna',
      period: '2020 – 2022',
      scoreLabel: 'Percentage',
      scoreValue: '87.5%',
    },
    {
      degree: 'Class X (SSLC)',
      institution: 'Government Girls High School, Shravanabelagola',
      period: '2019 – 2020',
      scoreLabel: 'Percentage',
      scoreValue: '73.6%',
    },
  ] as EducationItem[],
  contact: {
    phoneDisplay: '+91-9591681729',
    phoneHref: 'tel:+919591681729',
    email: 'aisharad29@gmail.com',
    emailHref: 'mailto:aisharad29@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/aishwarya-aishu-820371363',
    linkedinLabel: 'linkedin.com/in/aishwarya-aishu-820371363',
    location: 'Shravanabelagola, Hassan / Mysore, Karnataka',
  },
};
