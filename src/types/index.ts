export type WindowId = 
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'services'
  | 'testimonials'
  | 'contact'
  | 'certificates'
  | 'timeline'
  | 'pricing'
  | 'projectDetail';

export interface OsWindow {
  id: WindowId;
  title: string;
  iconName: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position?: { x: number; y: number };
  size?: { width: number; height: number };
  data?: any;
}

export interface Project {
  id: string;
  title: string;
  category: 'Web Application' | 'UI/UX Design' | 'Mobile App' | 'AI Integration';
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  client: string;
  duration: string;
  role: string;
  techStack: string[];
  problem: string;
  solution: string;
  keyFeatures: string[];
  metrics: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    experience: string;
    icon?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  companyLogo?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  deliverables: string[];
  techStack: string[];
  startingPrice: string;
  timeline: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectWorkedOn: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  badge: string;
  link: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  duration: number; // seconds
  genre: string;
  synthTone: 'ambient' | 'cyber' | 'chill' | 'synthwave';
}

export interface SearchResultItem {
  id: string;
  type: 'window' | 'project' | 'action' | 'social';
  title: string;
  subtitle: string;
  icon: string;
  action: () => void;
}
