export type ProjectCategory = 
  | 'All Projects'
  | 'Full Stack Development'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Data Science'
  | 'Data Analytics'
  | 'Python Development'
  | 'Enterprise Applications';

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  objectives?: string[];
  longDescription?: string;
  category: ProjectCategory;
  featured: boolean;
  technologies: string[];
  highlights: string[];
  architecture?: {
    overview: string;
    components: string[];
  };
  challenges?: string[];
  verifiedOutcomes?: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
}

export type SkillCategory = 
  | 'Programming Languages'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Databases'
  | 'AI and Machine Learning'
  | 'Data Analytics'
  | 'Salesforce Administration'
  | 'Tools and Platforms'
  | 'Soft Skills';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  iconName?: string;
  description: string;
  relatedProjects?: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  responsibilities: string[];
  technologies: string[];
  discrepancyNote?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  score?: string;
  highlights: string[];
}

export type CertificateCategory =
  | 'Cloud Computing'
  | 'Artificial Intelligence / Machine Learning'
  | 'Data Science'
  | 'Data Analytics'
  | 'Internship'
  | 'Web & Software Engineering'
  | 'Workshops';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  period?: string;
  credentialCode?: string;
  category: CertificateCategory;
  fileUrl: string;
  previewUrl: string;
  fileType: 'pdf' | 'image';
  verified: boolean;
  skills: string[];
  description: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  isFork: boolean;
  isArchived: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  verified: boolean;
}

export interface NavItem {
  label: string;
  path: string;
  badge?: string;
}

