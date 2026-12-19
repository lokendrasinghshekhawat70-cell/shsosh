export const COMPANY_INFO = {
  name: 'Shsosh',
  legalName: 'Shsosh',
  tagline: 'WE BUILD DIGITAL EXPERIENCES THAT DRIVE THE FUTURE',
  description:
    'Shsosh is an international creative technology and game development agency in Jaipur, India engineering high-performance websites, mobile apps, games, and AI-powered digital solutions.',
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
  operatingHours: 'Mon to Sat • 9:00 AM – 7:00 PM',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
    dribbble: 'https://dribbble.com',
    youtube: 'https://youtube.com',
  },
};

export const COMPANY_STATS = [
  { id: 'projects', value: 50, suffix: '+', label: 'Projects Completed' },
  { id: 'clients', value: 30, suffix: '+', label: 'Happy Clients' },
  { id: 'experts', value: 15, suffix: '+', label: 'Creative Experts' },
  { id: 'experience', value: 5, suffix: '+', label: 'Years of Experience' },
];

export const ABOUT_PILLARS = [
  {
    badge: '100% Dedicated Support',
    title: 'Client First',
    desc: 'Every milestone, sprint, and design decision revolves around your business growth and user satisfaction.',
  },
  {
    badge: 'Agile Delivery',
    title: 'Fast Launch',
    desc: 'Rapid prototyping and weekly staging or playable builds so you hit the market ahead of competitors.',
  },
  {
    badge: 'Growth Driven',
    title: 'Engaging Genuine Customers',
    desc: 'High-retention UI/UX, intuitive onboarding, and performance-tuned experiences built for real users.',
  },
  {
    badge: 'Omnichannel Reach',
    title: 'Creating Constant Digital Presence',
    desc: 'Cohesive web, mobile, and SEO ecosystems that keep your brand visible 24/7 across every device.',
  },
  {
    badge: 'Long-Term Partnership',
    title: 'Building Strong Rapport',
    desc: 'Transparent communication, post-launch live-ops, and direct access to our Jaipur leadership team.',
  },
];

export const CAPABILITY_METRICS = [
  { label: 'Web & App Development', percent: 95 },
  { label: 'Game Design & Interactive Dev', percent: 98 },
  { label: 'SEO Campaigns & Digital Marketing', percent: 92 },
  { label: 'Client Satisfaction Guarantee', percent: 100 },
];

export const SERVICES = [
  {
    id: 'website-development',
    slug: 'website-development',
    title: 'Website Development',
    illustration: 'web',
    iconName: 'Globe',
    accent: 'from-blue-500 via-cyan-500 to-violet-500',
    shortDesc:
      'Blazing-fast corporate platforms, portfolio websites, and custom React & Next.js web applications built for conversion.',
    features: [
      'Business & Corporate Websites',
      'React & Next.js Web Apps',
      'High-Speed Landing Pages',
      'Headless CMS & API Integrations',
    ],
    techStack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    illustration: 'mobile',
    iconName: 'Smartphone',
    accent: 'from-violet-500 via-blue-500 to-cyan-400',
    shortDesc:
      'Fluid, native-grade iOS, Android, and cross-platform mobile applications engineered for performance and retention.',
    features: [
      'Android & iOS Native Apps',
      'Flutter & React Native Apps',
      'Real-Time Telemetry & Push',
      'App Store & Play Store Launch',
    ],
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase'],
  },
  {
    id: 'game-development',
    slug: 'game-development',
    title: 'Game Development',
    illustration: 'game',
    iconName: 'Gamepad2',
    accent: 'from-cyan-400 via-blue-600 to-purple-600',
    shortDesc:
      'Immersive 2D & 3D worlds, real-time multiplayer architectures, and cross-platform games crafted in Unity and Unreal Engine.',
    features: [
      '2D & 3D Game Development',
      'Unity & Unreal Engine 5',
      'Multiplayer & Netcode Systems',
      'Game UI, VFX & Optimization',
    ],
    techStack: ['Unity', 'Unreal Engine', 'C++ / C#', 'Photon', 'Blender'],
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    illustration: 'uiux',
    iconName: 'Palette',
    accent: 'from-violet-500 via-purple-500 to-cyan-400',
    shortDesc:
      'Human-centered interfaces, scalable design systems, SaaS dashboards, and interactive clickable prototypes.',
    features: [
      'Website & Mobile App UI Design',
      'Enterprise Dashboard UX',
      'Wireframing & Prototyping',
      'Design Systems & Tokens',
    ],
    techStack: ['Figma', 'Framer', 'Spline 3D', 'Design Tokens', 'WCAG AA'],
  },
  {
    id: 'ecommerce-development',
    slug: 'ecommerce-development',
    title: 'E-Commerce Development',
    illustration: 'ecommerce',
    iconName: 'ShoppingBag',
    accent: 'from-cyan-400 via-blue-500 to-indigo-600',
    shortDesc:
      'High-converting online storefronts, multi-vendor marketplaces, and custom checkout pipelines with payment integration.',
    features: [
      'Custom Storefronts & Marketplaces',
      'WooCommerce & Headless Commerce',
      'Razorpay, Stripe & UPI Integration',
      'Inventory & Order Automation',
    ],
    techStack: ['Next.js', 'WordPress', 'WooCommerce', 'Stripe / Razorpay', 'MongoDB'],
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    illustration: 'marketing',
    iconName: 'TrendingUp',
    accent: 'from-blue-500 via-violet-500 to-pink-500',
    shortDesc:
      'Data-driven performance marketing, social media growth campaigns, and cohesive brand positioning that scale ROI.',
    features: [
      'Performance Ads & Lead Funnels',
      'Social Media Marketing',
      'Brand Strategy & Content',
      'Conversion Rate Optimization',
    ],
    techStack: ['Meta Ads', 'Google Ads', 'Analytics', 'Growth Funnels', 'CRM'],
  },
  {
    id: 'seo-optimization',
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    illustration: 'seo',
    iconName: 'Search',
    accent: 'from-emerald-400 via-cyan-500 to-blue-600',
    shortDesc:
      'Technical SEO, Core Web Vitals optimization, schema markup, and authority building to dominate search rankings.',
    features: [
      'Technical & On-Page SEO',
      'Core Web Vitals Speed Tuning',
      'Local & National Ranking',
      'Schema Markup & Audit Reports',
    ],
    techStack: ['Technical SEO', 'Google Search Console', 'Schema.org', 'Ahrefs', 'Lighthouse'],
  },
  {
    id: 'custom-software-development',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    illustration: 'software',
    iconName: 'Cpu',
    accent: 'from-cyan-400 via-indigo-500 to-violet-600',
    shortDesc:
      'Tailored enterprise software, SaaS platforms, business management systems, and scalable CRM & ERP solutions.',
    features: [
      'Enterprise SaaS & Web Portals',
      'CRM & ERP Management Systems',
      'Cloud API & Microservices',
      'Legacy System Modernization',
    ],
    techStack: ['Node.js', 'Express.js', 'Python', 'MongoDB', 'MySQL'],
  },
  {
    id: 'ai-automation-solutions',
    slug: 'ai-automation-solutions',
    title: 'AI & Automation Solutions',
    illustration: 'ai',
    iconName: 'Bot',
    accent: 'from-violet-500 via-cyan-400 to-blue-500',
    shortDesc:
      'Intelligent AI agents, workflow automation, custom LLM chatbots, and predictive analytics integrated into your stack.',
    features: [
      'Custom AI Chatbots & Assistants',
      'Business Workflow Automation',
      'Python ML & Data Pipelines',
      'WhatsApp & CRM Bot Integration',
    ],
    techStack: ['Python', 'OpenAI / LLMs', 'LangChain', 'FastAPI', 'Webhooks'],
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All Projects',
  'Website Projects',
  'Mobile Applications',
  'Gaming Projects',
  'E-Commerce Platforms',
  'Custom Software',
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'aether-protocol',
    name: 'Aether Protocol: Neon Horizon',
    category: 'Gaming Projects',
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
    category: 'Gaming Projects',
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
    category: 'Website Projects',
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
    category: 'E-Commerce Platforms',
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
    category: 'Mobile Applications',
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
    category: 'Mobile Applications',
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
    category: 'Website Projects',
    image: '/images/projects/nexus-esports-os.svg',
    subtitle: 'Tournament Broadcast & Player Portal',
    description:
      'Modular dark-mode web platform and live match telemetry HUD crafted for international esports broadcasts.',
    client: 'Apex Global League',
    year: '2026',
    metrics: '140+ Reusable Components • WCAG AA',
    tech: ['React.js', 'Next.js', 'WebSockets', 'Tailwind CSS'],
  },
  {
    id: 'synapse-erp-ux',
    name: 'Synapse Cloud ERP Suite',
    category: 'Custom Software',
    image: '/images/projects/synapse-erp-ux.svg',
    subtitle: 'Enterprise Analytics & Workflow Software',
    description:
      'Complete custom ERP platform unifying inventory, billing, role-based access, and automated supply-chain reporting.',
    client: 'Synapse Systems',
    year: '2025',
    metrics: '-58% Task Time • 94 SUS Score',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React.js'],
  },
];

export const TECHNOLOGIES = [
  { name: 'React.js', category: 'Frontend', color: 'from-cyan-400 to-blue-500', code: 'Re' },
  { name: 'Next.js', category: 'Full-Stack', color: 'from-slate-200 to-slate-400', code: 'Nx' },
  { name: 'JavaScript', category: 'Language', color: 'from-amber-300 to-yellow-500', code: 'JS' },
  { name: 'TypeScript', category: 'Language', color: 'from-blue-400 to-indigo-500', code: 'TS' },
  { name: 'Node.js', category: 'Backend', color: 'from-emerald-400 to-green-600', code: 'No' },
  { name: 'Express.js', category: 'Backend', color: 'from-zinc-300 to-zinc-500', code: 'Ex' },
  { name: 'MongoDB', category: 'Database', color: 'from-emerald-400 to-teal-500', code: 'Mg' },
  { name: 'MySQL', category: 'Database', color: 'from-sky-400 to-blue-600', code: 'SQ' },
  { name: 'Python', category: 'AI & Backend', color: 'from-blue-400 to-amber-400', code: 'Py' },
  { name: 'Flutter', category: 'Mobile', color: 'from-sky-400 to-cyan-500', code: 'Fl' },
  { name: 'React Native', category: 'Mobile', color: 'from-cyan-400 to-violet-500', code: 'RN' },
  { name: 'WordPress', category: 'CMS / E-Com', color: 'from-blue-400 to-sky-600', code: 'WP' },
  { name: 'Unity', category: 'Game Engine', color: 'from-zinc-200 to-indigo-400', code: 'Un' },
  { name: 'Unreal Engine', category: 'Game Engine', color: 'from-violet-400 to-blue-500', code: 'UE' },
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
    desc: 'Deep-dive workshops into your business goals, target audience, market landscape, and technical requirements.',
  },
  {
    num: '02',
    title: 'Planning',
    desc: 'System architecture, milestone roadmaps, tech stack selection, and transparent sprint planning.',
  },
  {
    num: '03',
    title: 'UI/UX Design',
    desc: 'Interactive wireframes, 3D/2D visual concepts, UI design systems, and clickable Figma prototypes.',
  },
  {
    num: '04',
    title: 'Development',
    desc: 'Clean, modular, high-performance engineering with weekly staging builds and playable demos.',
  },
  {
    num: '05',
    title: 'Testing',
    desc: 'Automated testing, cross-device QA, security audits, load testing, and 60fps performance tuning.',
  },
  {
    num: '06',
    title: 'Launch & Support',
    desc: 'Zero-downtime deployment, store submission, telemetry monitoring, and dedicated ongoing maintenance.',
  },
];

export const WHY_CHOOSE_US = [
  {
    iconName: 'Users',
    title: 'Experienced Development Team',
    desc: 'Senior game programmers, full-stack architects, and creative UI/UX designers collaborating under one roof.',
  },
  {
    iconName: 'Cpu',
    title: 'Modern Technologies',
    desc: 'React, Next.js, Node.js, Python, Flutter, Unity, and Unreal Engine 5 engineered for longevity.',
  },
  {
    iconName: 'Palette',
    title: 'Creative UI/UX',
    desc: 'Bespoke glassmorphic interfaces, micro-interactions, and conversion-focused user journeys.',
  },
  {
    iconName: 'Zap',
    title: 'Fast Performance',
    desc: '95+ Lighthouse scores, edge caching, and sub-second load times across desktop and mobile.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'Secure Development',
    desc: 'OWASP-aligned coding practices, encrypted APIs, role-based access, and regular security audits.',
  },
  {
    iconName: 'Clock',
    title: 'On-Time Delivery',
    desc: 'Agile two-week sprints, transparent milestone tracking, and predictable ship dates.',
  },
  {
    iconName: 'Headphones',
    title: 'Dedicated Support',
    desc: 'Direct WhatsApp & phone access to our Jaipur engineering leads plus post-launch maintenance.',
  },
  {
    iconName: 'Layers',
    title: 'Scalable Solutions',
    desc: 'Cloud-ready architectures designed to scale smoothly from MVP launch to millions of users.',
  },
];

export const COMPARISON_ROWS = [
  { feature: 'Custom UI/UX & Bespoke Branding', us: 'Tailored from Scratch', others: 'Generic Templates' },
  { feature: 'Performance & Speed Tuning', us: '95+ Lighthouse & 60FPS', others: 'Unoptimized Bloat' },
  { feature: 'Direct Team Communication', us: 'Direct WhatsApp & Lead Access', others: 'Slow Ticket Queues' },
  { feature: 'Code Ownership & Security', us: '100% Clean IP + Security Audit', others: 'Locked / Fragile Code' },
  { feature: 'Post-Launch Support & Scaling', us: 'Dedicated SLA & Live-Ops', others: 'Paid Extra for Fixes' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'VP of Product',
    company: 'Vanguard Interactive',
    projectType: '3D Multiplayer Game',
    initials: 'ER',
    gradient: 'from-cyan-400 to-blue-600',
    rating: 5,
    review:
      'Shsosh delivered our Unreal Engine 5 multiplayer vertical slice ahead of schedule. Their netcode optimization and visual polish rival top AAA studios.',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Chief Technology Officer',
    company: 'QuantumPay Financial',
    projectType: 'Enterprise Fintech Web App',
    initials: 'MC',
    gradient: 'from-indigo-400 to-purple-600',
    rating: 5,
    review:
      'Rebuilding our global treasury platform with Shsosh cut page latency by 68% and transformed our enterprise UX. Truly world-class engineering.',
  },
  {
    id: 3,
    name: 'Sophia Alverez',
    role: 'Founder & CEO',
    company: 'Pulse Labs Inc.',
    projectType: 'iOS & Android Mobile App',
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
    projectType: '2D Unity Game',
    initials: 'DT',
    gradient: 'from-teal-400 to-indigo-500',
    rating: 5,
    review:
      'Their 2D shader work and combat feel tuning elevated Lumina Veil beyond what we imagined. Players constantly praise how responsive the game feels.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What services does Shsosh specialize in?',
    answer:
      'We provide end-to-end Website Development, Mobile App Development (Android, iOS, Flutter, React Native), 2D/3D Game Development (Unity & Unreal Engine), UI/UX Design, E-Commerce Platforms, Custom Software, SEO, Digital Marketing, and AI Automation solutions.',
  },
  {
    question: 'How is project pricing structured?',
    answer:
      'We offer both fixed-scope milestone pricing for clearly defined websites, apps, and games, as well as dedicated monthly team retainers for evolving products. After a quick discovery call, we share a transparent breakdown with zero hidden fees.',
  },
  {
    question: 'What are typical project timelines?',
    answer:
      'High-converting business websites typically launch in 2–4 weeks, custom web/e-commerce platforms in 4–8 weeks, cross-platform mobile apps in 6–12 weeks, and 2D/3D games in 8–20+ weeks depending on scope and multiplayer complexity.',
  },
  {
    question: 'Which technologies and game engines do you use?',
    answer:
      'For web and software we use React.js, Next.js, TypeScript, Node.js, Express.js, Python, MongoDB, MySQL, and WordPress. For mobile we use Flutter and React Native, and for games we build with Unity and Unreal Engine.',
  },
  {
    question: 'Do you provide post-launch maintenance and support?',
    answer:
      'Yes. Every project includes post-launch warranty support, and we offer flexible ongoing maintenance plans covering server monitoring, OS/store updates, security patches, feature additions, and live-ops.',
  },
];

export const BLOG_CATEGORIES = ['ALL', 'APP DEV', 'WEB DEV', 'GAME DEV', 'AI & TECH'];

export const BLOG_POSTS = [
  {
    id: 'ai-revolutionizing-app-dev',
    featured: true,
    category: 'APP DEV',
    date: 'December 12, 2026',
    readTime: '6 min read',
    image: '/images/projects/pulse-ai-fitness.svg',
    title: 'How AI Is Revolutionizing Mobile & Cross-Platform App Development',
    excerpt:
      'Explore how on-device machine learning, adaptive UI personalization, and automated QA pipelines are cutting mobile delivery times in half.',
    content: [
      'Modern mobile applications are no longer static CRUD interfaces. With CoreML, TensorFlow Lite, and edge inference APIs, apps now adapt in real time to user behavior, voice commands, and biometric telemetry.',
      'At Shsosh, our mobile engineering pods combine Flutter and React Native with lightweight AI agents for smart onboarding, predictive search, and instant customer support.',
      'Teams that integrate automated visual regression testing and CI/CD pipelines ship twice as fast while maintaining 99.9% crash-free sessions across Android and iOS.',
    ],
  },
  {
    id: 'unreal-unity-multiplayer-architecture',
    featured: false,
    category: 'GAME DEV',
    date: 'December 5, 2026',
    readTime: '7 min read',
    image: '/images/projects/aether-protocol.svg',
    title: 'Architecting Low-Latency Multiplayer Worlds in Unity & Unreal Engine 5',
    excerpt:
      'A practical breakdown of client-side prediction, server reconciliation, and frame-time profiling for 60–120 FPS multiplayer games.',
    content: [
      'Responsive combat and movement in multiplayer games depend on deterministic tick rates, snapshot interpolation, and smart bandwidth compression.',
      'Whether building a 2D Unity brawler or a 3D Unreal Engine 5 action RPG, profiling draw calls and network replication early prevents costly bottlenecks near launch.',
    ],
  },
  {
    id: 'nextjs-performance-blueprint',
    featured: false,
    category: 'WEB DEV',
    date: 'November 28, 2026',
    readTime: '5 min read',
    image: '/images/projects/quantumpay-cloud.svg',
    title: 'The 95+ Lighthouse Blueprint for Enterprise React & Next.js Platforms',
    excerpt:
      'How server components, edge caching, and lean bundle splitting turn complex web applications into sub-second experiences.',
    content: [
      'Speed directly drives conversion and SEO rankings. By eliminating render-blocking scripts, optimizing vector assets, and streaming server-rendered routes, enterprise dashboards feel instantaneous.',
      'Our web architecture checklist covers Core Web Vitals, accessible keyboard navigation, and zero-downtime edge deployments.',
    ],
  },
  {
    id: 'whatsapp-ai-automation-workflows',
    featured: false,
    category: 'AI & TECH',
    date: 'November 19, 2026',
    readTime: '4 min read',
    image: '/images/projects/synapse-erp-ux.svg',
    title: 'Automating Lead Qualification & Support with AI + WhatsApp APIs',
    excerpt:
      'Learn how growing businesses connect custom LLM assistants with WhatsApp and CRM pipelines to respond to every inquiry in seconds.',
    content: [
      'Speed to lead is one of the highest-leverage metrics for digital agencies and e-commerce brands. Connecting structured intake forms with automated WhatsApp routing ensures zero lost inquiries.',
      'Paired with custom CRM webhooks, teams gain instant visibility into budget, service interest, and follow-up status.',
    ],
  },
];
