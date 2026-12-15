// Type definitions for portfolio data

export interface Personal {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  tagline: string;
  volume: string;
  year: string;
}

export interface About {
  greeting: string;
  statement: string;
  introduction: string;
}

export interface Education {
  period: string;
  degree: string;
  institution: string;
}

export interface Skills {
  [category: string]: string[];
}

export interface PersonalTouch {
  heading: string;
  text: string;
}

export interface Outro {
  mainText: string;
  supportingText: string;
}

export interface Contact {
  linkedin: string;
  github: string;
  email: string;
  resume: string;
}

export interface Footer {
  name: string;
  tagline: string;
  copyright: string;
}

export interface Content {
  personal: Personal;
  about: About;
  education: Education[];
  skills: Skills;
  personalTouch: PersonalTouch;
  outro: Outro;
  contact: Contact;
  footer: Footer;
}

export interface ProjectDetails {
  problem: string;
  approach: string;
  implementation: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  folderLabel?: string;
  workflow?: string[];
  contributors?: string[];
  category: string;
  description: string;
  technologies: string[];
  github: string;
  image?: string;
  featured?: boolean;
  details: ProjectDetails;
}

export interface ProjectsData {
  projects: Project[];
}

export interface Experience {
  id: string;
  title: string;
  label: string;
  description: string;
  images: string[];
  type: 'presentation' | 'collaboration' | 'achievement';
  achievement: string | null;
}

export interface ExperiencesData {
  experiences: Experience[];
}

export interface Annotation {
  text: string;
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  align?: 'left' | 'right' | 'center';
}
