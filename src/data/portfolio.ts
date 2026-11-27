export type ProjectCategory =
  | 'All'
  | 'Generative AI'
  | 'MERN Stack'
  | 'React.js'
  | 'Web Development';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights: string[];
  stack: string[];
  linkLabel: string;
  linkUrl: string;
  images: {
    col1Top: string;
    col1Bottom: string;
    col2Main: string;
  };
}

export interface CapabilityItem {
  number: string;
  name: string;
  description: string;
  tags: string[];
}

export interface SkillCategory {
  category: string;
  technologies: string[];
}

export const MARQUEE_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export const DECORATIVE_3D_ASSETS = {
  topLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  topRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const ABOUT_SCROLL_TEXT =
  "I'm Safak Ali, an AI/ML Engineer & Full-Stack Developer based in Delhi NCR, India. Specializing in Generative AI, RAG, Agentic AI, and modern React interfaces to turn ambitious ideas into intelligent digital experiences.";

export const ABOUT_DETAILS = [
  { label: 'Name', value: 'Safak Ali' },
  { label: 'Role', value: 'AI/ML Engineer & Full-Stack Developer' },
  { label: 'Location', value: 'Delhi NCR, India' },
  { label: 'Education', value: 'B.Tech CSE (AI & ML), Hi-Tech Institute of Engineering & Technology' },
];

export const CAPABILITY_ITEMS: CapabilityItem[] = [
  {
    number: '01',
    name: 'Generative AI & RAG',
    description:
      'Architecting retrieval-augmented generation pipelines, document Q&A chatbots, and LLM workflows with Python, LangChain, and structured prompt engineering.',
    tags: ['Python', 'Generative AI', 'RAG', 'LangChain'],
  },
  {
    number: '02',
    name: 'Agentic AI & Machine Learning',
    description:
      'Building intelligent systems and autonomous tool-using agents grounded in practical machine learning principles and measurable evaluation.',
    tags: ['Machine Learning', 'Agentic AI', 'LLMs'],
  },
  {
    number: '03',
    name: 'Full-Stack Web Engineering',
    description:
      'Designing and shipping responsive, high-craft web applications using React, JavaScript, Node.js, Express.js, and MongoDB.',
    tags: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
  },
  {
    number: '04',
    name: 'Algorithms & Systems (C++)',
    description:
      'Solving algorithmic challenges and sharpening Data Structures and Algorithms fundamentals across C++ and Python for competitive programming.',
    tags: ['C++', 'Python', 'DSA'],
  },
  {
    number: '05',
    name: 'Product Prototyping & Open Source',
    description:
      'Rapidly taking ideas from concept to live prototype, participating in AI hackathons like PromptWars, and contributing to open-source communities.',
    tags: ['Git', 'GitHub', 'Open Source'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Core Stack',
    technologies: ['Python', 'C++', 'React', 'JavaScript'],
  },
  {
    category: 'AI & Machine Learning',
    technologies: ['Machine Learning', 'Generative AI', 'RAG', 'Agentic AI'],
  },
  {
    category: 'Full-Stack & Tools',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'LangChain', 'Git', 'GitHub'],
  },
];

export const STICKY_PROJECTS: ProjectItem[] = [
  {
    id: 'ai-pdf-research-assistant',
    number: '01',
    title: 'AI PDF Research Assistant',
    category: 'Generative AI',
    description:
      'An AI-powered document question-answering application using PDF processing, semantic retrieval, and conversational chatbot functionality.',
    highlights: [
      'PDF ingestion, text chunking, and vector retrieval pipeline.',
      'Context-grounded conversational Q&A powered by LLMs and RAG.',
      'Built to accelerate literature review and technical research synthesis.',
    ],
    stack: ['Python', 'Generative AI', 'RAG', 'LangChain'],
    linkLabel: 'GitHub Repository',
    linkUrl: 'https://github.com/kjaid0341-creator?tab=repositories',
    images: {
      col1Top:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      col1Bottom:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      col2Main:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
    },
  },
  {
    id: 'staynest',
    number: '02',
    title: 'StayNest',
    category: 'MERN Stack',
    description:
      'A full-stack accommodation booking platform inspired by Airbnb with listing discovery, reservations, and RESTful backend architecture.',
    highlights: [
      'Full-stack property listing, discovery, and booking workflow.',
      'Express.js REST APIs backed by structured MongoDB schemas.',
      'Responsive React interface tailored for effortless navigation.',
    ],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    linkLabel: 'GitHub Repository',
    linkUrl: 'https://github.com/kjaid0341-creator?tab=repositories',
    images: {
      col1Top:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      col1Bottom:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      col2Main:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
    },
  },
  {
    id: 'mirai-web-beta',
    number: '03',
    title: 'Mirai Web Beta',
    category: 'React.js',
    description:
      'A product-based web application integrating DummyJSON APIs for beauty and fragrance products with fast client-side state updates.',
    highlights: [
      'Live product catalog fetching and category filtering from DummyJSON APIs.',
      'Clean product detail presentation with pricing, ratings, and stock states.',
      'Modular React component architecture with responsive styling.',
    ],
    stack: ['React', 'JavaScript', 'REST APIs', 'Tailwind CSS'],
    linkLabel: 'GitHub Repository',
    linkUrl: 'https://github.com/kjaid0341-creator?tab=repositories',
    images: {
      col1Top:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      col1Bottom:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      col2Main:
        'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
    },
  },
];

export const ADDITIONAL_PROJECT: ProjectItem = {
  id: 'notes-website',
  number: '04',
  title: 'Notes Website',
  category: 'Web Development',
  description: 'A web-based platform for organizing and accessing notes quickly across devices.',
  highlights: [
    'Structured note creation, editing, and instant retrieval workflow.',
    'Focused typography and distraction-free reading layout.',
    'Built for fast daily access across desktop and mobile viewports.',
  ],
  stack: ['HTML', 'CSS', 'JavaScript'],
  linkLabel: 'Visit Website',
  linkUrl: 'https://github.com/kjaid0341-creator?tab=repositories',
  images: {
    col1Top: STICKY_PROJECTS[0].images.col1Top,
    col1Bottom: STICKY_PROJECTS[1].images.col1Bottom,
    col2Main: STICKY_PROJECTS[2].images.col2Main,
  },
};

export const EXPERIENCE_ITEMS = [
  {
    role: 'AI/ML & Generative AI Builder',
    organization: 'Independent Projects & Labs',
    period: '2024 — Present',
    summary:
      'Designing RAG systems, PDF research assistants, and agentic AI workflows using Python, LangChain, and modern LLM APIs.',
  },
  {
    role: 'Full-Stack Web Developer',
    organization: 'MERN & React Applications',
    period: '2024 — Present',
    summary:
      'Shipping end-to-end web products including StayNest and Mirai Web Beta with React, JavaScript, Node.js, Express.js, and MongoDB.',
  },
  {
    role: 'Competitive Programmer & Open-Source Contributor',
    organization: 'Codeforces · LeetCode · GitHub',
    period: 'Ongoing',
    summary:
      'Practicing Data Structures and Algorithms in C++ and Python while contributing to developer communities.',
  },
];

export const EDUCATION_ITEMS = [
  {
    institution: 'Hi-Tech Institute of Engineering & Technology',
    period: '2nd Year · Ongoing',
    details: [
      'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
      'Specialization: Artificial Intelligence & Machine Learning',
      'Location: Delhi NCR, India',
    ],
  },
  {
    institution: 'DPS Varanasi',
    period: 'Completed',
    details: [
      'Secondary and Senior Secondary Education',
      'Board: CBSE',
    ],
  },
];

export const ACHIEVEMENTS = [
  'Participated in PromptWars AI engineering challenge.',
  'Sports participation badge and bronze medal.',
  'Actively solving Data Structures & Algorithms on LeetCode and Codeforces.',
  'Contributing to open-source repositories and AI/ML developer communities.',
];

export const SOCIAL_LINKS = [
  {
    platform: 'LinkedIn',
    handle: 'linkedin.com/in/safak-ali-628a08404',
    url: 'https://www.linkedin.com/in/safak-ali-628a08404/',
    actionLabel: 'Visit',
  },
  {
    platform: 'GitHub',
    handle: 'github.com/kjaid0341-creator',
    url: 'https://github.com/kjaid0341-creator',
    actionLabel: 'Visit',
  },
  {
    platform: 'Codeforces',
    handle: 'kjaid0341',
    url: 'https://codeforces.com/profile/kjaid0341',
    actionLabel: 'Visit',
  },
  {
    platform: 'LeetCode',
    handle: 'safak7_248',
    url: 'https://leetcode.com/u/safak7_248/',
    actionLabel: 'Visit',
  },
];

export const EMAIL_ADDRESS = 'kjaid0341@gmail.com';
