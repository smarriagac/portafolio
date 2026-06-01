export type SkillCategory =
  | "frontend"
  | "mobile"
  | "backend"
  | "design"
  | "tools";

export interface Project {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  image: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  level?: number;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  avatar?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
