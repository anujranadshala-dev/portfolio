export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  summary: string[];
  yearsOfExperience: number;
  resumeUrl: string | null;
  socials: SocialLink[];
}

export type SkillLevel = 'expert' | 'proficient' | 'familiar' | 'learning';

export interface SkillGroup {
  category: string;
  items: { name: string; level: SkillLevel }[];
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string | null;
  location: string | null;
  highlights: string[];
  tech: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  consoleUrl?: string | null;
  docsUrl?: string | null;
  featured: boolean;
}

export interface Education {
  degree: string;
  school: string;
  start: string;
  end: string;
}

export interface Portfolio {
  profile: Profile;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

export interface ContactResponse {
  ok: boolean;
  detail: string;
}
