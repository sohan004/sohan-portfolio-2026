export const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Experience', href: 'experience' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
];

export const info = {
  name: 'Sohan',
  title: 'Software Engineer',
  tagline: 'Backend Architect · Microservices · Real-Time Systems',
  location: 'Dhaka, Bangladesh',
  email: 'aryansohan02@gmail.com',
  phone: '+880 1867689987',
  github: 'https://github.com/sohan004',
  linkedin: 'https://www.linkedin.com/in/aryan-sohan-155683278/',
  bio: "Senior Software Engineer with 4+ years of production experience designing distributed systems, microservices architectures, and high-performance backends. I don't just write code — I solve reliability, scalability, and delivery problems at their root.",
  bio2: "At StarConnect, I reduced p95 latency from 4s → 140ms, eliminated 23 duplicate payment charges, and resolved a 48-hour notification outage. I care deeply about system correctness, failure isolation, and shipping things that actually hold up in production.",
  available: false,
  availableText: 'Open to opportunities',
};

export const stats = [
  { label: 'Years Experience', value: '4+', icon: '⚡' },
  { label: 'Services Built', value: '10+', icon: '🏗️' },
  { label: 'Latency Improvement', value: '97%', icon: '📉' },
  { label: 'Test Coverage', value: '~80%', icon: '✅' },
];

export const skills = [
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#6c63ff',
    items: [
      { name: 'Node.js / NestJS', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'Express.js', level: 90 },
      { name: 'Microservices / System Design', level: 88 },
      { name: 'REST API Design', level: 94 },
    ],
  },
  {
    category: 'Messaging & Real-Time',
    icon: '📡',
    color: '#00d4ff',
    items: [
      { name: 'RabbitMQ (AMQP)', level: 88 },
      { name: 'Redis (Cache / Pub-Sub)', level: 90 },
      { name: 'Socket.IO / WebRTC', level: 85 },
      { name: 'Kafka', level: 75 },
      { name: 'Event-Driven Architecture', level: 87 },
    ],
  },
  {
    category: 'Databases & Search',
    icon: '🛢️',
    color: '#a855f7',
    items: [
      { name: 'MySQL / PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 88 },
      { name: 'Elasticsearch', level: 82 },
      { name: 'Schema Design & Indexing', level: 86 },
      { name: 'Aggregation Pipelines', level: 83 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    color: '#f59e0b',
    items: [
      { name: 'AWS / Azure', level: 80 },
      { name: 'Docker / Kubernetes', level: 82 },
      { name: 'CI/CD (GitHub Actions)', level: 85 },
      { name: 'Nginx', level: 78 },
      { name: 'Firebase', level: 75 },
    ],
  },
  {
    category: 'Testing & Quality',
    icon: '🧪',
    color: '#10b981',
    items: [
      { name: 'Jest', level: 88 },
      { name: 'TDD Principles', level: 85 },
      { name: 'Unit / Integration Testing', level: 87 },
      { name: 'SuperTest', level: 80 },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#ec4899',
    items: [
      { name: 'Next.js / React.js', level: 93 },
      { name: 'Redux / RTK', level: 91 },
      { name: 'TypeScript', level: 95 },
      { name: 'Ant Design / Shadcn UI', level: 90 },
    ],
  },
];

export const techCloud = [
  { name: 'NestJS', emoji: '🐱', color: '#e0234e' },
  { name: 'Node.js', emoji: '🟢', color: '#68A063' },
  { name: 'TypeScript', emoji: 'TS', color: '#3178C6' },
  { name: 'RabbitMQ', emoji: '🐇', color: '#FF6600' },
  { name: 'Redis', emoji: '⚡', color: '#DC382D' },
  { name: 'Kafka', emoji: '📨', color: '#231F20' },
  { name: 'Socket.IO', emoji: '🔌', color: '#010101' },
  { name: 'WebRTC', emoji: '📹', color: '#333333' },
  { name: 'MySQL', emoji: '🐬', color: '#4479A1' },
  { name: 'MongoDB', emoji: '🍃', color: '#47A248' },
  { name: 'PostgreSQL', emoji: '🐘', color: '#336791' },
  { name: 'Elasticsearch', emoji: '🔍', color: '#FEC514' },
  { name: 'Docker', emoji: '🐳', color: '#2496ED' },
  { name: 'Kubernetes', emoji: '☸️', color: '#326CE5' },
  { name: 'AWS', emoji: '☁️', color: '#FF9900' },
  { name: 'Next.js', emoji: '▲', color: '#ffffff' },
  { name: 'React.js', emoji: '⚛️', color: '#61DAFB' },
  { name: 'Jest', emoji: '🃏', color: '#C21325' },
];

export const experience = [
  {
    company: 'StarConnect',
    url: 'https://www.starconnect.com',
    location: 'Dhaka, BD · Onsite',
    type: 'Product',
    color: '#6c63ff',
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Dec 2025 – Present',
        highlights: [
          'Eliminated 23 duplicate payment charges via Redis idempotency (SET NX) + DB-level deduplication.',
          'Resolved 48h notification outage — introduced DLQ, schema validation, auto-recovery consumers. Latency → <2s.',
          'Prevented cache stampede with distributed locking + TTL jitter — reduced DB load 200 queries → 1. p95 latency 4s → ~140ms.',
          'Drove architecture decisions, mentored engineers, owned sprint planning and release tagging.',
          'Built centralized structured logging + distributed tracing across RabbitMQ & Elasticsearch.',
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Mar 2025 – Nov 2025',
        highlights: [
          'Designed greenfield microservices from blank slate — 10+ service boundaries, AMQP over HTTP for delivery durability.',
          'Drove TDD adoption team-wide — reached ~80% coverage (unit/integration/e2e) using Jest + SuperTest.',
          'Built real-time chat, WebRTC video calls, schedule-based booking, APNs push notifications, and multi-gateway payments.',
          'Integrated Elasticsearch for platform-wide search across 10+ independently deployable services.',
        ],
      },
    ],
  },
  {
    company: 'Raintor Ltd',
    url: 'https://www.raintor.com',
    location: 'Dhaka, BD · Onsite',
    type: 'Product',
    color: '#00d4ff',
    roles: [
      {
        title: 'Lead Frontend Engineer',
        period: 'May 2024 – Feb 2025',
        highlights: [
          'Led team responsible for 16+ dashboard panels on high-traffic UAE food delivery platform.',
          'Designed microfrontend architecture — eliminated release coupling, enabled parallel team development.',
          'Set measurable performance benchmarks — resolved rendering bottlenecks and reduced bundle sizes.',
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Jan 2023 – Apr 2024',
        highlights: [
          'Built full-stack production applications using Node.js, TypeScript, React, Socket.IO, WebRTC, MongoDB.',
          'Implemented real-time messaging and live notifications via Socket.IO and Redis pub/sub.',
          'Designed RESTful APIs with RBAC, input validation, and structured error handling.',
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: 'StarConnect',
    subtitle: 'Global Expert Consultation Platform',
    description:
      'Distributed system with 10+ microservices, AMQP-based internal communication, WebRTC video, Elasticsearch-powered expert discovery, and multi-gateway payments. Failure isolation was a first-class architectural requirement.',
    impact: [
      '90% query speed improvement via Elasticsearch',
      'Replaced external vendor — saved $20k/year on video infra',
      '0 inconsistent payment records on failure',
    ],
    tech: ['NestJS', 'Microservices', 'RabbitMQ', 'Elasticsearch', 'Redis', 'MySQL', 'WebRTC', 'Agora', 'Next.js', 'AWS'],
    live: 'https://www.starconnect.com',
    github: null,
    accent: '#6c63ff',
    category: 'backend',
    featured: true,
  },
  {
    title: 'Zooome',
    subtitle: 'Live Video Conferencing App',
    description:
      'Full-featured video conferencing platform — the complete Google Meet alternative. Supports multi-participant video/audio calls, screen sharing, real-time chat, room management, and peer-to-peer WebRTC connections with low-latency signaling.',
    impact: [
      'Full Google Meet feature parity',
      'WebRTC peer-to-peer — zero media server cost',
      'Real-time signaling via Socket.IO',
    ],
    tech: ['React.js', 'Node.js', 'Socket.IO', 'WebRTC', 'Firebase', 'TypeScript'],
    live: 'https://zooome.web.app/',
    github: null,
    accent: '#00d4ff',
    category: 'fullstack',
    featured: true,
  },
  {
    title: 'Galiver',
    subtitle: 'Scalable E-Commerce Platform',
    description:
      '100% solo-built e-commerce platform handling 1,000+ orders/day. Full order lifecycle management, courier integration, real-time inventory tracking, compound-indexed MongoDB schemas with no N+1 patterns on hot paths.',
    impact: [
      '1,000+ orders/day in production',
      'Zero-downtime deploys via GitHub Actions CI/CD',
      'No N+1 patterns on hot DB paths',
    ],
    tech: ['Node.js', 'Express.js', 'TypeScript', 'MongoDB', 'Next.js', 'Redux', 'AWS', 'Docker', 'Nginx'],
    live: 'https://www.galiver.shop',
    github: null,
    accent: '#10b981',
    category: 'fullstack',
    featured: true,
  },
  {
    title: 'Lalon Shop BD',
    subtitle: 'Bangla Traditional E-Commerce',
    description:
      'E-commerce platform celebrating Bangladeshi traditional products. Features bilingual interface, smooth checkout flow capturing name, phone, address and upazila/district, Facebook Messenger integration for support, and social commerce (Facebook & TikTok).',
    impact: [
      'Full order management & checkout flow',
      'Social commerce — Facebook & TikTok integrated',
      'Optimized for mobile-first BD shoppers',
    ],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Redux', 'Tailwind CSS'],
    live: 'https://www.lalonshopbd.com/',
    github: null,
    accent: '#f59e0b',
    category: 'frontend',
    featured: false,
  },
  {
    title: 'Glamory BD',
    subtitle: 'Beauty & Cosmetics E-Commerce',
    description:
      'Online shopping platform for cosmetics, skincare, and beauty products in Bangladesh. Features SSL-secured checkout, product search, shopping cart, and omnichannel presence across Facebook, TikTok, and Instagram.',
    impact: [
      'SSL-secured checkout & payments',
      'Omnichannel: Facebook, TikTok, Instagram',
      'Responsive, mobile-first design',
    ],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    live: 'https://glamorybd.com/',
    github: null,
    accent: '#ec4899',
    category: 'frontend',
    featured: false,
  },
  {
    title: 'China Gallery',
    subtitle: 'Multi-Category Online Shop',
    description:
      'Bilingual (English/Bangla) e-commerce platform offering wide product variety across Bangladesh. Features smart delivery cost calculator with tiered pricing (Dhaka/outside Dhaka), order tracking, and popular category browsing.',
    impact: [
      'Bilingual UI — English & Bangla',
      'Smart delivery pricing (Dhaka/outside)',
      'Order tracking & multi-category support',
    ],
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Redux', 'Tailwind CSS'],
    live: 'https://chinagallery.shop/',
    github: null,
    accent: '#a855f7',
    category: 'frontend',
    featured: false,
  },
];

export const education = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Sonargaon University',
    period: 'Running',
    icon: '🎓',
    color: '#6c63ff',
  },
  {
    degree: 'Higher Secondary Certificate',
    institution: 'Dhanmondi Ideal College',
    period: 'Completed',
    gpa: 'GPA: 3.83',
    icon: '📚',
    color: '#00d4ff',
  },
];
