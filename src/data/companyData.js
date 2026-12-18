export const COMPANY_INFO = {
  name: 'Shsosh',
  legalName: 'Shsosh Private Lvt',
  tagline: 'We Build Digital Experiences That Inspire.',
  description:
    'Shsosh Private Lvt is an international creative technology and game development agency engineering AAA-grade interactive worlds, high-velocity web platforms, and next-generation mobile applications.',
  email: 'hello@shsosh.com',
  phone: '+91 8005669468',
  whatsapp: '918005669468',
  contacts: [
    { name: 'Abhishek Soni', phone: '+91 8005669468', raw: '918005669468' },
    { name: 'Lokendra Singh Shekhawat', phone: '+91 9929129232', raw: '919929129232' },
    { name: 'Praveen Sharma', phone: '+91 8619962160', raw: '918619962160' },
  ],
  location: 'Gopalpura, Near Drishti Coaching, Jaipur, India',
  address: 'Gopalpura, Near Drishti Coaching, Jaipur, Rajasthan, India',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    dribbble: 'https://dribbble.com',
    youtube: 'https://youtube.com',
  },
};

// Editable sample company statistics
export const COMPANY_STATS = [
  { id: 'projects', value: 50, suffix: '+', label: 'Projects Completed' },
  { id: 'clients', value: 30, suffix: '+', label: 'Happy Clients' },
  { id: 'experts', value: 15, suffix: '+', label: 'Creative Experts' },
  { id: 'experience', value: 5, suffix: '+', label: 'Years of Experience' },
];

export const SERVICES = [
  {
    id: 'game-development',
    slug: 'game-development',
    title: 'Game Development',
    illustration: 'game',
    iconName: 'Gamepad2',
    accent: 'from-cyan-400 via-blue-500 to-purple-500',
    shortDesc:
      'Immersive 2D & 3D worlds, real-time multiplayer architectures, and console-ready experiences built with Unity and Unreal Engine.',
    features: [
      '2D Game Development',
      '3D Game Development',
      'Unity Game Development',
      'Unreal Engine Development',
      'Multiplayer Games',
    ],
    techStack: ['Unreal Engine 5', 'Unity 3D', 'C++ / C#', 'Photon / Mirror', 'Blender'],
  },
  {
    id: 'website-development',
    slug: 'website-development',
    title: 'Website Development',
    illustration: 'web',
    iconName: 'Globe',
    accent: 'from-blue-400 via-indigo-500 to-cyan-400',
    shortDesc:
      'Blazing-fast corporate platforms, high-converting e-commerce stores, and bespoke React & Next.js web applications.',
    features: [
      'Business Websites',
      'E-commerce Websites',
      'Portfolio Websites',
      'Custom Web Applications',
      'React & Next.js Development',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    illustration: 'mobile',
    iconName: 'Smartphone',
    accent: 'from-purple-400 via-indigo-500 to-blue-500',
    shortDesc:
      'Fluid, native-grade iOS, Android, and cross-platform mobile experiences engineered for scale and retention.',
    features: [
      'Android Applications',
      'iOS Applications',
      'Cross-platform Applications',
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    illustration: 'uiux',
    iconName: 'Palette',
    accent: 'from-pink-500 via-purple-500 to-cyan-400',
    shortDesc:
      'Human-centered interfaces, interactive design systems, executive dashboards, and high-fidelity prototypes.',
    features: [
      'Website UI Design',
      'Mobile App UI Design',
      'Dashboard Design',
      'Prototyping & Wireframing',
    ],
    techStack: ['Figma', 'Framer', 'After Effects', 'Design Systems', 'Spline 3D'],
  },
  {
    id: 'software-development',
    slug: 'software-development',
    title: 'Software Development',
    illustration: 'software',
    iconName: 'Cpu',
    accent: 'from-cyan-400 via-teal-400 to-blue-500',
    shortDesc:
      'Tailored enterprise software, automated business management systems, and scalable CRM & ERP platforms.',
    features: [
      'Custom Software',
      'Business Management Systems',
      'CRM & ERP Solutions',
    ],
    techStack: ['Python', 'Go', 'PostgreSQL', 'Docker', 'AWS / Cloud'],
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    illustration: 'marketing',
    iconName: 'TrendingUp',
    accent: 'from-indigo-400 via-purple-500 to-pink-500',
    shortDesc:
      'Data-driven growth engines combining technical SEO, high-impact social campaigns, and cohesive brand strategy.',
    features: [
      'SEO Optimization',
      'Social Media Marketing',
      'Branding & Strategy',
    ],
    techStack: ['Technical SEO', 'Analytics', 'Growth Funnels', 'Brand Identity', 'Performance Ads'],
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All Projects',
  'Games',
  'Websites',
  'Mobile Apps',
  'UI/UX',
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'aether-protocol',
    name: 'Aether Protocol: Neon Horizon',
    category: 'Games',
    image: '/images/projects/aether-protocol.svg',
    subtitle: '3D Sci-Fi Action RPG • Unreal Engine 5',
    description:
      'A cyberpunk open-zone action RPG featuring real-time ray-traced lighting, dynamic combat AI, and 64-player co-op raids.',
    client: 'Vanguard Interactive',
    year: '2026',
    metrics: '120 FPS Target • 450K+ Wishlists',
    tech: ['Unreal Engine 5', 'C++', 'Niagara VFX', 'Dedicated Multiplayer'],
  },
  {
    id: 'lumina-veil',
    name: 'Lumina Veil',
    category: 'Games',
    image: '/images/projects/lumina-veil.svg',
    subtitle: '2D Atmospheric Metroidvania • Unity',
    description:
      'Hand-crafted 2D parallax bioluminescent world with fluid frame-by-frame combat and procedural dynamic audio.',
    client: 'Starlight Indie Collective',
    year: '2025',
    metrics: '96% Positive Reviews • Steam & Switch',
    tech: ['Unity 2D', 'C#', 'Shader Graph', 'FMOD'],
  },
  {
    id: 'quantumpay-cloud',
    name: 'QuantumPay Global Platform',
    category: 'Websites',
    image: '/images/projects/quantumpay-cloud.svg',
    subtitle: 'Enterprise Fintech Web App • Next.js',
    description:
      'High-frequency cross-border treasury web application handling real-time FX settlement and sub-second analytics.',
    client: 'QuantumPay Financial',
    year: '2026',
    metrics: '$2.4B+ Annual Volume • 99.99% Uptime',
    tech: ['Next.js', 'TypeScript', 'WebSockets', 'Tailwind CSS'],
  },
  {
    id: 'veloce-3d-commerce',
    name: 'Veloce Hypercars 3D Store',
    category: 'Websites',
    image: '/images/projects/veloce-3d-commerce.svg',
    subtitle: 'Interactive 3D E-Commerce Experience',
    description:
      'Bespoke luxury automotive configurator allowing buyers to customize carbon trims and interiors in real-time 3D.',
    client: 'Veloce Motors',
    year: '2025',
    metrics: '+185% Engagement • 3.4x Conversion',
    tech: ['React', 'Three.js', 'Stripe', 'Edge CDN'],
  },
  {
    id: 'pulse-ai-fitness',
    name: 'PulseAI Biometric Coach',
    category: 'Mobile Apps',
    image: '/images/projects/pulse-ai-fitness.svg',
    subtitle: 'Cross-Platform iOS & Android App',
    description:
      'Real-time computer-vision posture tracking and adaptive workout programming synced with wearable telemetry.',
    client: 'Pulse Labs Inc.',
    year: '2026',
    metrics: '4.9★ App Store • 250K+ Active Users',
    tech: ['React Native', 'CoreML', 'HealthKit', 'GraphQL'],
  },
  {
    id: 'orbit-fleet-mobile',
    name: 'Orbit Fleet Command',
    category: 'Mobile Apps',
    image: '/images/projects/orbit-fleet-mobile.svg',
    subtitle: 'Enterprise Logistics Mobile Suite',
    description:
      'Offline-first Android & iOS dispatch application with live GPS telemetry, route optimization, and digital proof of delivery.',
    client: 'Orbit Global Logistics',
    year: '2025',
    metrics: '32% Faster Dispatch • 18 Countries',
    tech: ['Flutter', 'Kotlin', 'Swift', 'Mapbox'],
  },
  {
    id: 'nexus-esports-os',
    name: 'Apex Arena Esports OS',
    category: 'UI/UX',
    image: '/images/projects/nexus-esports-os.svg',
    subtitle: 'Tournament Broadcast & Player Dashboard',
    description:
      'Modular dark-mode design system and live match telemetry HUD crafted for international esports broadcasts.',
    client: 'Apex Global League',
    year: '2026',
    metrics: '140+ Reusable Components • WCAG AA',
    tech: ['Figma', 'Design Tokens', 'Prototyping', 'Motion Specs'],
  },
  {
    id: 'synapse-erp-ux',
    name: 'Synapse Cloud ERP Interface',
    category: 'UI/UX',
    image: '/images/projects/synapse-erp-ux.svg',
    subtitle: 'Enterprise Analytics & Workflow Design',
    description:
      'Complete UX overhaul of a legacy supply-chain ERP into an intuitive, keyboard-first command center.',
    client: 'Synapse Systems',
    year: '2025',
    metrics: '-58% Task Time • 94 SUS Score',
    tech: ['Figma', 'User Research', 'Wireframing', 'Interactive Prototypes'],
  },
];

export const GAME_SHOWCASE_ITEMS = [
  {
    id: 'cyber-rpg',
    mode: '3d',
    badge: '3D AAA Pipeline • Unreal Engine 5',
    title: 'Cyberpunk & Sci-Fi 3D Worlds',
    description:
      'Photorealistic PBR environments, custom character rigging, Lumen global illumination, and low-latency dedicated multiplayer servers.',
    highlights: ['60–120 FPS Optimization', 'Custom AI & Boss Systems', 'Cross-Platform Netcode'],
  },
  {
    id: 'metroidvania-2d',
    mode: '2d',
    badge: '2D / 2.5D Craft • Unity Engine',
    title: 'Stylized 2D Worlds & Characters',
    description:
      'Expressive hand-illustrated characters, multi-plane parallax environments, custom 2D lighting shaders, and crisp game feel.',
    highlights: ['Skeletal & Frame Animation', 'Custom Particle Shaders', 'PC, Mobile & Console'],
  },
];

export const GAME_DEV_PROCESS = [
  { step: '01', title: 'Concept & Worldbuilding', desc: 'Core loop, lore, art bible & playable greybox.' },
  { step: '02', title: 'Art & 3D/2D Asset Pipeline', desc: 'Characters, environments, rigging & VFX shaders.' },
  { step: '03', title: 'Gameplay & Netcode', desc: 'Physics, combat feel, AI & multiplayer sync.' },
  { step: '04', title: 'QA, Profiling & Launch', desc: 'Frame-time profiling, store certification & live-ops.' },
];

export const WORK_PROCESS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Deep-dive workshops into your business goals, target players or users, market landscape, and technical constraints.',
  },
  {
    num: '02',
    title: 'Plan',
    desc: 'System architecture, milestone roadmaps, engine/stack selection, and transparent sprint planning.',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Interactive wireframes, 3D/2D visual concepts, UI design systems, and clickable prototypes.',
  },
  {
    num: '04',
    title: 'Develop',
    desc: 'Clean, modular, high-performance engineering with weekly playable builds and staging previews.',
  },
  {
    num: '05',
    title: 'Test',
    desc: 'Automated testing, cross-device QA, security audits, load testing, and 60fps performance tuning.',
  },
  {
    num: '06',
    title: 'Launch',
    desc: 'Zero-downtime deployment, app/game store submission, telemetry monitoring, and ongoing growth support.',
  },
];

export const WHY_CHOOSE_US = [
  {
    iconName: 'Sparkles',
    title: 'Creative & Innovative Solutions',
    desc: 'We blend bold artistic direction with bleeding-edge engineering to craft products that stand apart.',
  },
  {
    iconName: 'Users',
    title: 'Experienced Development Team',
    desc: 'Senior game programmers, full-stack architects, and award-winning UI/UX designers under one roof.',
  },
  {
    iconName: 'Cpu',
    title: 'Modern Technologies',
    desc: 'Unreal Engine 5, Unity, React, Next.js, Flutter, and cloud-native infrastructure built for the future.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'High-Quality Development',
    desc: 'Rigorous code reviews, automated QA pipelines, and obsessive attention to micro-interactions.',
  },
  {
    iconName: 'Clock',
    title: 'On-Time Project Delivery',
    desc: 'Agile two-week sprints, transparent milestone tracking, and predictable ship dates.',
  },
  {
    iconName: 'Headphones',
    title: 'Dedicated Client Support',
    desc: 'Direct Slack/Discord channels with your engineering leads plus post-launch maintenance & live-ops.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'VP of Product',
    company: 'Vanguard Interactive',
    initials: 'ER',
    gradient: 'from-cyan-400 to-blue-600',
    rating: 5,
    review:
      'NexusForge delivered our Unreal Engine 5 multiplayer vertical slice ahead of schedule. Their netcode optimization and visual polish rival top AAA studios.',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Chief Technology Officer',
    company: 'QuantumPay Financial',
    initials: 'MC',
    gradient: 'from-indigo-400 to-purple-600',
    rating: 5,
    review:
      'Rebuilding our global treasury platform with NexusForge cut page latency by 68% and transformed our enterprise UX. Truly world-class engineering.',
  },
  {
    id: 3,
    name: 'Sophia Alverez',
    role: 'Founder & CEO',
    company: 'Pulse Labs Inc.',
    initials: 'SA',
    gradient: 'from-purple-400 to-pink-600',
    rating: 5,
    review:
      'From initial Figma prototypes to a 4.9-star iOS and Android launch, their team felt like an extension of our own. Every animation and interaction is effortless.',
  },
  {
    id: 4,
    name: 'David Takahashi',
    role: 'Creative Director',
    company: 'Starlight Indie Collective',
    initials: 'DT',
    gradient: 'from-teal-400 to-indigo-500',
    rating: 5,
    review:
      'Their 2D shader work and combat feel tuning elevated Lumina Veil beyond what we imagined. Players constantly praise how responsive the game feels.',
  },
];
