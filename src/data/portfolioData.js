export const PROFILE = {
  name: 'Roshna Parveen S',
  shortName: 'ROSHNA PARVEEN',
  handle: 'roshnaparveen18',
  shortMark: 'roshna.dev',
  role: 'B.E. Computer Science & Engineering Student',
  yearLabel: '2nd Year B.E. CSE',
  college: 'J.J. College of Engineering and Technology (JJCET)',
  cgpa: '8.87 CGPA',
  location: 'Tamil Nadu, India',
  email: 'roshnaparveen18@gmail.com',
  github: 'https://github.com/roshnaparveen18',
  linkedin: 'https://www.linkedin.com/in/roshna-parveen-s-5b7272425/',
  tagline: 'Thoughtful code. Practical systems.',
  bio: 'Second-year B.E. Computer Science & Engineering student at J.J. College of Engineering and Technology (8.87 CGPA) building full-stack Java Spring Boot & React applications, AI-powered workflows, and ESP32 IoT systems.',
};

export const PROJECTS = [
  {
    id: 'roshnamart',
    tray: 'featured',
    badge: 'JAVA FULL STACK · SPRING BOOT',
    title: 'RoshnaMart',
    subtitle: 'Multi-Vendor E-Commerce Marketplace & AI Chat Proxy',
    description:
      'Production-style multi-vendor e-commerce platform built with Spring Boot 3.3.3, Java 17, MySQL 8.4, and React 19 + Vite — connecting Buyers, Sellers, and Admins with strict JWT role isolation and dynamic database settings.',
    statusNote: '17 unit & integration tests · Docker ready',
    stack: [
      'Java 17',
      'Spring Boot 3.3.3',
      'Spring Security + JWT',
      'MySQL 8.4 + HikariCP',
      'React 19 + Vite',
      'Tailwind CSS',
      'GeminiChatProvider',
    ],
    image: '/images/roshnamart.svg',
    github: 'https://github.com/roshnaparveen18/RoshnaMart',
    highlights: [
      'Strict role isolation between ROLE_BUYER, ROLE_SELLER, and ROLE_ADMIN with consolidated checkout split into per-seller order items.',
      'Decoupled ChatProvider architecture (MockChatProvider & GeminiChatProvider) behind ChatServlet with 500-char limit, 10 msg/min rate limit, and session caching.',
      '100% real MySQL persistence via Spring Data JPA, dynamic commission & shipping calculation, custom ConfirmModal dialogs, and Swagger UI docs.',
    ],
  },
  {
    id: 'esp32-touchless',
    tray: 'featured',
    badge: 'IOT · HARDWARE',
    title: 'Touchless Sensor Using ESP32',
    subtitle: 'Contactless Proximity Detection & Trigger Prototype',
    description:
      'IoT-based proximity sensing project built on an ESP32 microcontroller to detect objects and hand movements without physical contact and trigger automated outputs reliably.',
    statusNote: 'hardware + embedded prototype',
    stack: ['ESP32', 'Proximity Sensor', 'C / C++', 'Embedded Logic'],
    image: '/images/esp32-sensor.svg',
    github: 'https://github.com/roshnaparveen18/portfolio',
    highlights: [
      'Contactless hand and object detection designed for hygienic, automated triggering.',
      'Interfaces proximity sensor readings with ESP32 microcontroller output control.',
    ],
  },
  {
    id: 'greenden',
    tray: 'featured',
    badge: 'FRONTEND · TAILWIND CSS',
    title: 'Greenden Storefront',
    subtitle: 'Responsive Multi-Page Botanical E-Commerce UI',
    description:
      'Responsive multi-page website built with HTML5 and Tailwind CSS featuring a landing showcase, product catalog view, and contact experience.',
    statusNote: 'responsive web build',
    stack: ['HTML5', 'Tailwind CSS', 'Responsive Design'],
    image: '/images/greenden.svg',
    github: 'https://github.com/roshnaparveen18/taidwin',
    highlights: [
      'Structured multi-page layout across index, products catalog, and contact pages.',
      'Styled cleanly using Tailwind CSS utility classes for mobile and desktop viewports.',
    ],
  },
  {
    id: 'web-resume',
    tray: 'foundations',
    badge: 'WEB · FOUNDATIONS',
    title: 'Interactive Resume & Portfolio v1',
    subtitle: 'Personal Academic & Technical Profile Pages',
    description:
      'Foundational HTML/CSS/JS repositories capturing my academic journey (8.87 CGPA, 90% HSC, 92% SSLC), programming strengths, and early project milestones.',
    statusNote: 'public on GitHub',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
    image: '/images/portfolio-web.svg',
    github: 'https://github.com/roshnaparveen18/My-resume',
    highlights: [
      'Documented programming foundations across Python, Java, C, C++, HTML, CSS, JavaScript, and MySQL.',
      'Version-controlled on GitHub as the starting point before this 3D interactive portfolio.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'skills-languages',
    category: 'Programming Languages',
    accent: 'rose',
    items: [
      { name: 'Java (17)', level: 'Spring Boot, OOP, Collections · Infosys Certified' },
      { name: 'C++', level: 'IIT Bombay EduPyramids Advanced C++ (95.00%)' },
      { name: 'C', level: 'Pointers, Structures & Systems · Coursera Certified' },
      { name: 'Python', level: 'Scripting, Problem Solving & Foundations' },
      { name: 'JavaScript (ES6+)', level: 'React UI, Async APIs & DOM Workflows' },
    ],
  },
  {
    id: 'skills-fullstack',
    category: 'Full-Stack & Databases',
    accent: 'violet',
    items: [
      { name: 'Spring Boot 3.3.3', level: 'REST APIs, Spring Data JPA, Spring Security & JWT' },
      { name: 'React 19 + Vite', level: 'Context API, Axios, Responsive Component Systems' },
      { name: 'Tailwind CSS & HTML5', level: 'Modern dark/light glassmorphic & storefront UIs' },
      { name: 'MySQL 8.4 & SQL', level: 'Relational schemas, HikariCP pooling, transactional queries' },
    ],
  },
  {
    id: 'skills-ai-cloud',
    category: 'AI, IoT & Engineering Tools',
    accent: 'cyan',
    items: [
      { name: 'Claude & Gemini AI', level: 'Claude Code 101, Cowork, Tag & GeminiChatProvider' },
      { name: 'ESP32 & IoT Sensors', level: 'Touchless proximity sensing & automated triggers' },
      { name: 'Docker & Swagger', level: 'Containerized builds, SpringDoc OpenAPI, Git & GitHub' },
      { name: 'Professional Skills', level: 'TCS iON Career Edge: Communication, Problem Solving & AI Overview' },
    ],
  },
];

export const CREDENTIALS = [
  {
    id: 'cred-iitb-cpp',
    title: 'Advanced Cpp Training (Score: 95.00%)',
    issuer: 'Spoken Tutorial · EduPyramids, SINE, IIT Bombay · Jun 29, 2026',
    detail:
      'Certificate ID 4659257WB6 · 1 Credit · Organized at J.J College of Engineering and Technology via remote IIT Bombay examination.',
    verifyUrl: null,
  },
  {
    id: 'cred-tcs-ion',
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'TCS iON · Tata Consultancy Services · Dec 13, 2026',
    detail:
      'Certificate ID 272697-34508705-1016 · Covers IT Foundational Skills, Overview of AI, Problem-Solving Mindset, Accounting, and Communication.',
    verifyUrl: null,
  },
  {
    id: 'cred-claude-code',
    title: 'Claude Code 101',
    issuer: 'Claude Academy · Dec 4, 2026',
    detail: 'Course completion badge covering agentic coding workflows with Claude Code.',
    verifyUrl: 'https://academy.claude.com/verify/880f9c4793a9dc29072f2f0fdcfe7722',
  },
  {
    id: 'cred-claude-cowork',
    title: 'Introduction to Claude Cowork',
    issuer: 'Claude Academy · Dec 4, 2026',
    detail: 'Course completion badge on collaborative AI task execution and workflow design.',
    verifyUrl: 'https://academy.claude.com/verify/1fffbfd52571da57d444afef3abd12cd',
  },
  {
    id: 'cred-claude-tag',
    title: 'Introduction to Claude Tag',
    issuer: 'Claude Academy · Dec 4, 2026',
    detail: 'Course completion badge on structured prompting and Claude interaction patterns.',
    verifyUrl: 'https://academy.claude.com/verify/cf6bc6484eb001595770426b0a9ca543',
  },
  {
    id: 'cred-infosys-java',
    title: 'Programming using Java',
    issuer: 'Infosys Springboard',
    detail: 'Core Java programming, object-oriented design, and software development foundations.',
    verifyUrl: null,
  },
  {
    id: 'cred-coursera-cpp',
    title: 'C++ for Everybody',
    issuer: 'Coursera',
    detail: 'Structured programming, object-oriented principles, and problem solving in C++.',
    verifyUrl: null,
  },
  {
    id: 'cred-coursera-c',
    title: 'C for Everybody',
    issuer: 'Coursera',
    detail: 'Foundational C syntax, control flow, functions, and memory concepts.',
    verifyUrl: null,
  },
];

export const EDUCATION = [
  {
    period: '2nd Year · Ongoing',
    degree: 'B.E. Computer Science and Engineering',
    school: 'J.J. College of Engineering and Technology (JJCET)',
    score: '8.87 CGPA',
  },
  {
    period: 'HSC · 12th',
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Senior Secondary Education',
    score: '90%',
  },
  {
    period: 'SSLC · 10th',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    school: 'Secondary Education',
    score: '92%',
  },
];

export const MILESTONES = [
  {
    id: 'mile-tcs-ion',
    date: 'Dec 13, 2026',
    badge: 'CERTIFIED',
    tag: 'TCS iON · PROFESSIONAL',
    title: 'Completed TCS iON Career Edge – Young Professional',
    detail:
      'Finished the 2-week Career Edge curriculum spanning IT Foundational Skills, Overview of Artificial Intelligence, Problem-Solving Mindset, Business Etiquette, and Communication (Cert ID: 272697-34508705-1016).',
  },
  {
    id: 'mile-claude-academy',
    date: 'Dec 4, 2026',
    badge: '3 BADGES',
    tag: 'CLAUDE ACADEMY · AI',
    title: 'Earned Claude Code 101, Claude Cowork & Claude Tag Badges',
    detail:
      'Completed three verified Claude Academy badges exploring agentic coding, collaborative AI workflows, and structured interaction design.',
  },
  {
    id: 'mile-roshnamart',
    date: 'Sep – Oct 2026',
    badge: 'SHIPPED',
    tag: 'SPRING BOOT · REACT',
    title: 'Built RoshnaMart Multi-Vendor Marketplace & AI Chat Proxy',
    detail:
      'Engineered a full-stack e-commerce marketplace with Spring Boot 3.3.3, MySQL 8.4, React 19, JWT RBAC isolation, dynamic commissions, GeminiChatProvider integration, and 17 backend tests.',
  },
  {
    id: 'mile-greenden',
    date: 'Sep 2026',
    badge: 'FRONTEND',
    tag: 'TAILWIND CSS',
    title: 'Shipped Greenden Responsive Plant Storefront',
    detail:
      'Created a multi-page Tailwind CSS storefront (home, product catalog, and contact pages) focused on clean layout and responsive design.',
  },
  {
    id: 'mile-iitb-cpp',
    date: 'Jun 29, 2026',
    badge: '95.00%',
    tag: 'IIT BOMBAY · C++',
    title: 'Completed Advanced C++ Training at JJCET (IIT Bombay Spoken Tutorial)',
    detail:
      'Scored 95.00% (1 Credit) in the remotely invigilated Advanced Cpp Training examination offered by EduPyramids, SINE, IIT Bombay.',
  },
];
