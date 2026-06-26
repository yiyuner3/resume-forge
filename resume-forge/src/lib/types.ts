export interface Personal {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  highlights: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url: string;
  tech: string[];
}

export interface ResumeData {
  personal: Personal;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}

export type TemplateKey = "modern" | "classic" | "minimal";

export function createEmptyResume(): ResumeData {
  return {
    personal: {
      name: "", title: "", email: "", phone: "", location: "",
      website: "", github: "", linkedin: "", summary: "",
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
  };
}

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
