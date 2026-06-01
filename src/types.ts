export interface Metric {
  label: string;
  value: string;
}

export interface ProjectType {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  bullets: string[];
  technologies: string[];
  category: "Full Stack" | "Systems" | "Smart Tech";
  demoUrl?: string;
  githubUrl?: string;
  stats: Metric[];
  logs: string[];
}

export interface ExperienceType {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  bullets: string[];
  skills: string[];
  metrics: Metric[];
}

export interface SkillItem {
  name: string;
  level: number; // percentage (e.g. 90)
  codeExample: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: SkillItem[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}
