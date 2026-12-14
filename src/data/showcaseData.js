export const CAPABILITIES_3D = [
  {
    id: 'cap-java',
    kicker: '01 · WHAT I BUILD',
    title: 'Java & Spring Boot',
    subtitle: 'Secure, role-governed multi-vendor backends backed by relational SQL.',
    bullets: [
      'Spring Boot 3.3.3 & Java 17',
      'Spring Security & JWT RBAC',
      'MySQL 8.4 & HikariCP pooling',
      'Hibernate JPA & Swagger UI',
    ],
    timeline: 'RoshnaMart · Full Stack',
    metric: 'Spring Boot · MySQL',
    iconKey: 'layers',
    accent: '#F4A896',
  },
  {
    id: 'cap-frontend',
    kicker: '02 · WHAT I BUILD',
    title: 'React & Modern Web',
    subtitle: 'Responsive storefront interfaces, live search, and interactive UI flows.',
    bullets: [
      'React 19 & Vite build pipelines',
      'Tailwind CSS responsive layouts',
      'Axios & Context state flows',
      'Semantic HTML5 & JavaScript',
    ],
    timeline: '4+ Web Repos',
    metric: 'React 19 · Tailwind',
    iconKey: 'code',
    accent: '#8B74FF',
  },
  {
    id: 'cap-ai',
    kicker: '03 · WHAT I BUILD',
    title: 'AI & Claude Workflows',
    subtitle: 'Decoupled LLM proxies, rate-limited chat endpoints, and AI engineering tools.',
    bullets: [
      'Claude Code 101 & Cowork badges',
      'GeminiChatProvider & MockChatProvider',
      'Session caching & rate limiting',
      'TCS iON AI & IT foundations',
    ],
    timeline: '3 Claude Badges',
    metric: 'Claude · Gemini',
    iconKey: 'sparkles',
    accent: '#FF94C2',
  },
  {
    id: 'cap-cpp',
    kicker: '04 · WHAT I BUILD',
    title: 'C, C++ & Python',
    subtitle: 'Strong core programming, memory fundamentals, and algorithmic problem solving.',
    bullets: [
      'IIT Bombay Advanced C++ (95%)',
      'Coursera C++ & C for Everybody',
      'Infosys Springboard Java',
      'Python scripting & data logic',
    ],
    timeline: '95.00% IITB Score',
    metric: 'C++ · Java · Python',
    iconKey: 'cpu',
    accent: '#64D2FF',
  },
  {
    id: 'cap-iot',
    kicker: '05 · WHAT I BUILD',
    title: 'ESP32 & IoT Sensing',
    subtitle: 'Contactless microcontroller prototypes connecting proximity hardware to action.',
    bullets: [
      'ESP32 microcontroller logic',
      'Touchless proximity detection',
      'Automated hardware triggers',
      'Docker & Render deployments',
    ],
    timeline: 'Hardware + Cloud',
    metric: 'ESP32 · Docker',
    iconKey: 'radar',
    accent: '#7EE787',
  },
];

export const FEATURED_WORK_3D = [
  {
    id: 'roshnamart',
    badge: 'JAVA FULL STACK · SPRING BOOT',
    title: 'RoshnaMart',
    metricValue: '17',
    metricUnit: 'verified tests',
    subtitle: 'Multi-Vendor E-Commerce Marketplace & AI Chat Proxy',
    description:
      'Production-style multi-vendor marketplace built with Spring Boot 3.3.3, Java 17, MySQL 8.4, and React 19 + Vite — featuring strict Buyer/Seller/Admin JWT isolation, dynamic commission accounting, and a rate-limited ChatServlet.',
    stack: ['Java 17', 'Spring Boot 3.3', 'MySQL 8.4', 'React 19', 'JWT RBAC', 'Gemini AI'],
    image: '/images/roshnamart.svg',
    github: 'https://github.com/roshnaparveen18/RoshnaMart',
    accent: '#F4A896',
  },
  {
    id: 'esp32-touchless',
    badge: 'IOT · HARDWARE',
    title: 'Touchless Sensor (ESP32)',
    metricValue: 'ESP32',
    metricUnit: 'zero-touch IoT',
    subtitle: 'Contactless Proximity Detection & Automation System',
    description:
      'IoT hardware project built with an ESP32 microcontroller and proximity sensors to detect nearby objects or hand gestures without physical contact and trigger automated outputs.',
    stack: ['ESP32', 'Proximity Sensor', 'C / C++', 'Embedded IoT'],
    image: '/images/esp32-sensor.svg',
    github: 'https://github.com/roshnaparveen18/portfolio',
    accent: '#7EE787',
  },
  {
    id: 'greenden',
    badge: 'FRONTEND · TAILWIND CSS',
    title: 'Greenden Storefront',
    metricValue: '3',
    metricUnit: 'responsive pages',
    subtitle: 'Multi-Page Plant & Botanical E-Commerce UI',
    description:
      'Clean responsive frontend storefront created with Tailwind CSS and HTML5 — organizing home landing sections, curated plant product listings, and contact pages.',
    stack: ['HTML5', 'Tailwind CSS', 'Responsive UI', 'Frontend'],
    image: '/images/greenden.svg',
    github: 'https://github.com/roshnaparveen18/taidwin',
    accent: '#64D2FF',
  },
  {
    id: 'web-resume',
    badge: 'WEB · FOUNDATIONS',
    title: 'Portfolio & HTML Resume',
    metricValue: '8.87',
    metricUnit: 'university CGPA',
    subtitle: 'Structured Academic Profile & Early Web Craft',
    description:
      'Clean web foundations documenting academic milestones (8.87 CGPA at JJCET, 90% HSC, 92% SSLC), core programming skills, and verified certifications.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
    image: '/images/portfolio-web.svg',
    github: 'https://github.com/roshnaparveen18/My-resume',
    accent: '#8B74FF',
  },
];

export const PROCESS_STEPS = [
  {
    number: 1,
    code: '01',
    label: 'Understand',
    kicker: 'Step one',
    title: 'Listen',
    description:
      'Start from real user needs and clear boundaries — whether mapping Buyer, Seller, and Admin workflows or defining sensor triggers.',
    fingers: 1,
  },
  {
    number: 2,
    code: '02',
    label: 'Architect',
    kicker: 'Step two',
    title: 'Design',
    description:
      'Model normalized MySQL schemas, Spring Security JWT roles, decoupled AI chat providers, and responsive Tailwind component layouts.',
    fingers: 2,
  },
  {
    number: 3,
    code: '03',
    label: 'Build',
    kicker: 'Step three',
    title: 'Build',
    description:
      'Implement clean Java 17 & Spring Boot services, React 19 + Vite UIs, C/C++ logic, and ESP32 hardware interactions with care.',
    fingers: 3,
  },
  {
    number: 4,
    code: '04',
    label: 'Verify',
    kicker: 'Step four',
    title: 'Ship',
    description:
      'Validate with unit and integration tests, Docker & Render configs, clear README documentation, and clean commits on GitHub.',
    fingers: 4,
  },
];

export const COLLAB_MODES = [
  {
    id: 'collab-intern',
    title: 'SWE Internships',
    tag: '2nd Year · 8.87 CGPA',
    metric: 'B.E. CSE',
    summary: 'Java, Full-Stack & Software Engineering Internships',
    description:
      'Actively growing as a Computer Science & Engineering student at J.J. College of Engineering and Technology — ready to contribute to real engineering teams.',
    bullets: [
      '8.87 University CGPA · 90% HSC · 92% SSLC',
      'Java 17, Spring Boot 3, MySQL 8 & React 19',
      'IIT Bombay Advanced C++ certified (95.00%)',
      'TCS iON Career Edge Young Professional',
    ],
    ctaLabel: 'View Verified Credentials',
    action: 'credentials',
  },
  {
    id: 'collab-fullstack',
    title: 'Full-Stack & AI',
    tag: 'Spring Boot · React',
    metric: 'Java · AI',
    summary: 'Multi-Vendor Backends, React UIs & AI Chatbots',
    description:
      'Building end-to-end applications with role-based JWT security, relational databases, and safe server-side AI chatbot proxies.',
    bullets: [
      'Spring Boot REST APIs + SpringDoc Swagger UI',
      'Strict seller data isolation & transactional checkout',
      'Claude Academy & GeminiChatProvider integrations',
      'Dockerized stacks & automated test suites',
    ],
    ctaLabel: 'Browse All Projects',
    action: 'projects',
  },
  {
    id: 'collab-skills',
    title: 'Skills & Resume',
    tag: '8 Certifications',
    metric: 'Open Profile',
    summary: 'Complete Skill Matrix, Badges & Academic Milestones',
    description:
      'Inspect my full technical skill breakdown, verified Claude Academy & IIT Bombay credentials, and learning milestones in one place.',
    bullets: [
      '3 verified Claude Academy completion badges',
      'IIT Bombay EduPyramids Advanced C++ (95%)',
      'Infosys Springboard Java & Coursera C/C++',
      'Quick command search via ⌘K anywhere',
    ],
    ctaLabel: 'Open Skills & Resume',
    action: 'resume',
  },
];

export const INQUIRY_TOPICS = [
  'SWE Internship',
  'Java & Spring Boot',
  'Full-Stack React',
  'AI / Claude / Gemini',
  'ESP32 & IoT',
  'Hackathon Collaboration',
];

export const INQUIRY_SCOPES = [
  'Internship Opportunity',
  'Full-Stack Project',
  'Hackathon Team',
  'Open Source Collab',
];
