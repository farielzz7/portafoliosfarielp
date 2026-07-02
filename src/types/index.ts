export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  role: string;
  challenges: string;
  results: string;
  link: string;
  repo: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    role: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    website: string;
  };
  aboutMe: string;
  skills: {
    technical: string[];
    soft: string[];
  };
  projects: Project[];
  experience: Experience[];
  education: Education[];
  template: 'minimalist' | 'technical' | 'modern';
}
