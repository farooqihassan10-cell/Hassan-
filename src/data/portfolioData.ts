import { Project, SkillCategory, ExperienceItem, ServiceItem, Testimonial, Certificate, AudioTrack } from '../types';

export const PERSONAL_INFO = {
  name: 'Hassan Farooqi',
  title: 'UX/UI Designer & Creative Frontend Developer',
  subtitle: 'I craft immersive digital experiences with a blend of creativity, code, and strategy.',
  status: 'Available for new projects',
  location: 'Tokyo / Remote',
  email: 'farooqihassan10@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  dribbble: 'https://dribbble.com',
  instagram: 'https://instagram.com',
  resumeUrl: '#download-cv',
  heroImage: '/src/assets/images/anime_hero_hassan_1785437867675.jpg',
  avatarImage: '/src/assets/images/anime_avatar_geto_1785437884901.jpg',
  bio: `Passionate Creative Technologist and Senior Product Designer with over 6+ years of experience blending futuristic UI aesthetics with production-ready code. Specialized in glassmorphic interfaces, high-performance web animations, interactive web apps, and design systems for next-generation platforms.`
};

export const PROJECTS: Project[] = [
  {
    id: 'music-muzium',
    title: 'Music Muzium',
    category: 'Web Application',
    tagline: 'Futuristic Web3 Audio Synthesizer & Streaming Dashboard',
    description: 'A revolutionary dark-themed audio experience platform featuring real-time audio visualizers, spatial ambient mixing, and spatial glass audio widgets.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop'
    ],
    client: 'CyberSound Studio',
    duration: '3 Months',
    role: 'Lead UI Designer & Frontend Architect',
    techStack: ['React 19', 'TypeScript', 'Web Audio API', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
    problem: 'Traditional audio streaming web apps feel static and detached from the physical sensation of music.',
    solution: 'Designed an interactive glassmorphic OS environment where sound frequencies directly drive ambient lighting, particles, and 3D glass reflections in real time.',
    keyFeatures: [
      'Real-time Web Audio API frequency visualizer',
      'Spatial glass equalizers with particle physics',
      'Custom playlist management with drag-and-drop',
      'High-contrast dark red aesthetic with 60FPS fluid motion'
    ],
    metrics: ['+240% User Engagement Duration', '99.8% 60FPS Smooth Rendering', 'Featured on Awwwards Site of the Day'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    id: 'e-commerce-ui',
    title: 'E-Commerce Cyber UI',
    category: 'UI/UX Design',
    tagline: 'Next-Gen Luxury Apparel & Cyber Gear Storefront',
    description: 'An immersive liquid-glass e-commerce experience tailored for high-end streetwear and tech apparel with interactive 3D product previewers.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop'
    ],
    client: 'NeoTokyo Apparel',
    duration: '2 Months',
    role: 'Product Designer',
    techStack: ['Next.js', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Stripe API'],
    problem: 'High drop-off rates on mobile e-commerce checkout due to tedious form layouts and boring item cards.',
    solution: 'Built a single-gesture micro-checkout modal with liquid glass previews and instant magnetic swipe actions.',
    keyFeatures: [
      '360° interactive product viewer',
      'One-tap gesture cart drawer',
      'Live stock scarcity tickers with neon accents',
      'Multi-currency automatic conversion'
    ],
    metrics: ['+42% Conversion Rate Boost', '-35% Cart Abandonment Rate'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    id: 'dashboard-ui',
    title: 'Anime Cyber Analytics OS',
    category: 'AI Integration',
    tagline: 'AI-Powered System Monitor & Neural Data Hub',
    description: 'A dark futuristic anime dashboard interface for monitoring server health, AI model tokens, and spatial data analytics in real time.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1200&auto=format&fit=crop'
    ],
    client: 'Aether Neural Labs',
    duration: '4 Months',
    role: 'Lead UI/UX & Frontend Architect',
    techStack: ['React', 'TypeScript', 'D3.js', 'Recharts', 'Tailwind CSS', 'Gemini API'],
    problem: 'Complex system logs and AI telemetry were hard to digest for developers during high-load deployments.',
    solution: 'Engineered an anime-inspired heads-up display (HUD) dashboard with dynamic color alert hierarchies and live graph streaming.',
    keyFeatures: [
      'Interactive D3 network graphs',
      'Live server CPU & memory gauge widgets',
      'AI prompt response stream visualizer',
      'Glassmorphic resizable panel workspace'
    ],
    metrics: ['Used by over 15,000 active developers', '0.02s Latency Data Updates'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true
  },
  {
    id: 'mobile-health-os',
    title: 'Aura Health & Cyber Pulse',
    category: 'Mobile App',
    tagline: 'Biometric Health & Mindfulness Tracker',
    description: 'Mobile health companion app with interactive breathing loops, haptic biometric monitoring, and cyberpunk theme personalization.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop'
    ],
    client: 'Aura Health Inc.',
    duration: '2.5 Months',
    role: 'Mobile UI/UX Lead',
    techStack: ['React Native', 'Expo', 'Reanimated 3', 'Tailwind CSS', 'Node.js'],
    problem: 'Health apps look clinical, stressful, and overly formal, depressing user routine compliance.',
    solution: 'Transformed daily wellness tracking into a gaming-inspired quest dashboard with glow feedback and ambient audio loops.',
    keyFeatures: [
      'Biometric heart rate canvas visualizer',
      'Guided breathing diaphragm animation',
      'Daily streak quest tree',
      'Dark mode OLED contrast Optimization'
    ],
    metrics: ['4.9 Stars App Store Rating', '100k+ Active Downloads'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'UI/UX Design',
    icon: 'PenTool',
    skills: [
      { name: 'Figma & Design Systems', level: 98, experience: '6 Years' },
      { name: 'Glassmorphic UI Design', level: 96, experience: '5 Years' },
      { name: 'Prototyping & Wireframing', level: 94, experience: '6 Years' },
      { name: 'User Research & Testing', level: 88, experience: '4 Years' },
      { name: '3D UI & Spatial Interfaces', level: 85, experience: '3 Years' }
    ]
  },
  {
    title: 'Frontend Architecture',
    icon: 'Code',
    skills: [
      { name: 'React 19 / Next.js', level: 95, experience: '5 Years' },
      { name: 'TypeScript', level: 92, experience: '5 Years' },
      { name: 'Tailwind CSS v4', level: 98, experience: '5 Years' },
      { name: 'HTML5 / CSS3 / Canvas API', level: 96, experience: '6 Years' },
      { name: 'State Management (Zustand/Redux)', level: 90, experience: '4 Years' }
    ]
  },
  {
    title: 'Motion & Interactive',
    icon: 'Sparkles',
    skills: [
      { name: 'Framer Motion', level: 95, experience: '4 Years' },
      { name: 'GSAP Animations', level: 90, experience: '3 Years' },
      { name: 'Three.js / WebGL', level: 82, experience: '2 Years' },
      { name: 'SVG Micro-Animations', level: 94, experience: '5 Years' }
    ]
  },
  {
    title: 'Backend & AI Integration',
    icon: 'Cpu',
    skills: [
      { name: 'Node.js / Express', level: 88, experience: '4 Years' },
      { name: 'Google Gemini SDK / OpenAI', level: 90, experience: '2 Years' },
      { name: 'REST & GraphQL APIs', level: 86, experience: '4 Years' },
      { name: 'Firebase / Firestore', level: 88, experience: '4 Years' }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    company: 'Vortex Cyberlabs',
    role: 'Lead UI/UX Designer & Frontend Architect',
    period: '2023 - Present',
    type: 'Full-time',
    location: 'Remote',
    description: 'Directing creative UI architecture and interactive design for high-scale Web3 and AI products.',
    responsibilities: [
      'Architected liquid-glass component libraries adopted across 12 product lines',
      'Optimized web animation framerates from 40FPS to rock-solid 60FPS on low-tier mobile devices',
      'Mentored a team of 6 product designers and junior frontend engineers'
    ],
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma', 'Three.js'],
    achievements: ['Won 3 Awwwards Site of the Day honors', 'Reduced initial bundle load size by 45%']
  },
  {
    id: 'exp-2',
    company: 'Aether Digital Studio',
    role: 'Senior Product Designer & Web Developer',
    period: '2021 - 2023',
    type: 'Full-time',
    location: 'Tokyo, Japan',
    description: 'Designed and built custom bespoke web experiences, e-commerce storefronts, and brand identities.',
    responsibilities: [
      'Led client discovery workshops and translated brand briefs into interactive high-fidelity prototypes',
      'Built custom Web Audio visualizer dashboards for music labels and gaming studios'
    ],
    technologies: ['Next.js', 'Tailwind', 'GSAP', 'WebGL', 'Figma'],
    achievements: ['Delivered over 25 successful client projects with 100% satisfaction rating']
  },
  {
    id: 'exp-3',
    company: 'NeoTech Innovations',
    role: 'UI Designer & Frontend Developer',
    period: '2019 - 2021',
    type: 'Full-time',
    location: 'Remote',
    description: 'Created mobile-first user interfaces, design systems, and responsive web applications.',
    responsibilities: [
      'Designed over 80+ web pages and mobile wireframes in Figma',
      'Implemented clean, modular React frontend codebases'
    ],
    technologies: ['React', 'JavaScript', 'Sass', 'CSS Grid', 'Adobe XD'],
    achievements: ['Created company core design system used by 30+ team members']
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ui-ux-design',
    title: 'UI/UX & Spatial Design',
    category: 'Design',
    shortDesc: 'Designing intuitive, engaging, and high-contrast liquid glass user interfaces.',
    fullDesc: 'End-to-end digital product design including user research, design systems, interactive wireframing, liquid-glass visual direction, and micro-interaction specifications.',
    icon: 'PenTool',
    deliverables: ['Figma Design System', 'Interactive Prototypes', 'UX Audit & Research Document', 'Asset Export Bundle'],
    techStack: ['Figma', 'Protopie', 'Spline 3D', 'Adobe Creative Suite'],
    startingPrice: '$2,500',
    timeline: '2 - 3 Weeks'
  },
  {
    id: 'web-development',
    title: 'Creative Web Development',
    category: 'Development',
    shortDesc: 'Building fast, responsive, and GPU-accelerated websites with modern tech.',
    fullDesc: 'Transforming custom designs into production-ready full-stack applications. Includes smooth scroll, liquid glass effects, dark red neon lighting, and high performance.',
    icon: 'Code',
    deliverables: ['Full Source Code Repository', 'Production Build & Deployment', 'SEO Optimization', 'Core Web Vitals 95+ Score'],
    techStack: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    startingPrice: '$3,800',
    timeline: '3 - 4 Weeks'
  },
  {
    id: 'mobile-design',
    title: 'Mobile App Interfaces',
    category: 'Mobile',
    shortDesc: 'Creating seamless iOS & Android mobile app experiences that users love.',
    fullDesc: 'Custom cross-platform mobile user interface design with touch-first ergonomic layouts, dark-mode native themes, and fluid swipe gestures.',
    icon: 'Smartphone',
    deliverables: ['Mobile Figma UI Kit', 'Component States & Interactions', 'Developer Handoff Tokens'],
    techStack: ['React Native', 'Expo', 'Figma', 'Tailwind'],
    startingPrice: '$2,800',
    timeline: '2 - 3 Weeks'
  },
  {
    id: 'branding-identity',
    title: 'Cyber Branding & Motion',
    category: 'Branding',
    shortDesc: 'Crafting unique brand identities and logo animation systems that stand out.',
    fullDesc: 'Futuristic brand positioning, cyberpunk visual identity guidelines, custom vector logomarks, typography pairing, and motion logo idents.',
    icon: 'Layers',
    deliverables: ['Brand Guidelines PDF', 'Vector Logo Package', 'Animated Logo Ident (MP4/Lottie)', 'Color Palette & Typography System'],
    techStack: ['Adobe Illustrator', 'After Effects', 'Figma'],
    startingPrice: '$1,800',
    timeline: '1 - 2 Weeks'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Alex Vance',
    role: 'CEO & Founder',
    company: 'CyberSound Studio',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    content: 'Hassan is a true visionary designer. He turned our web app into an interactive OS experience that blew our community away. The attention to glass detail and lighting is unmatched!',
    rating: 5,
    projectWorkedOn: 'Music Muzium App'
  },
  {
    id: 'test-2',
    name: 'Elena Rostova',
    role: 'Creative Director',
    company: 'NeoTokyo Apparel',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    content: 'Working with Hassan was seamless. Our sales increased by over 40% after launching the new cyber e-commerce storefront. Outstanding speed and communication!',
    rating: 5,
    projectWorkedOn: 'E-Commerce Cyber UI'
  },
  {
    id: 'test-3',
    name: 'Marcus Thorne',
    role: 'VP of Product',
    company: 'Aether Neural Labs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    content: 'The dashboard Hassan built for our AI telemetry is pure art combined with extreme performance. Our engineering team loves working in it every single day.',
    rating: 5,
    projectWorkedOn: 'Anime Cyber Analytics OS'
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'Senior UX Architect Certification',
    issuer: 'Nielsen Norman Group',
    date: '2024',
    credentialId: 'NNG-998412',
    badge: 'Master Level',
    link: '#'
  },
  {
    id: 'cert-2',
    title: 'Advanced Creative Frontend Engineering',
    issuer: 'Awwwards Academy',
    date: '2023',
    credentialId: 'AWW-441029',
    badge: 'Awwwards Honors',
    link: '#'
  },
  {
    id: 'cert-3',
    title: 'Design Systems Architecture',
    issuer: 'Interaction Design Foundation',
    date: '2022',
    credentialId: 'IDF-88231',
    badge: 'Top 1%',
    link: '#'
  }
];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: 'track-1',
    title: 'Silence (Cyber Remix)',
    artist: 'Marshmello, Khalid',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
    duration: 195,
    genre: 'Synthwave',
    synthTone: 'ambient'
  },
  {
    id: 'track-2',
    title: 'Neo Tokyo Rain',
    artist: 'Cyberpunk Soundscapes',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop',
    duration: 210,
    genre: 'Lo-Fi Chill',
    synthTone: 'chill'
  },
  {
    id: 'track-3',
    title: 'Laser Beam Horizons',
    artist: 'Hassan Farooqi',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=200&auto=format&fit=crop',
    duration: 180,
    genre: 'Cyber Ambient',
    synthTone: 'cyber'
  }
];
