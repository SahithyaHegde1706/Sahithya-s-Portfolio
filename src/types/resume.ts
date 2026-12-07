export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationEntry {
  title: string;
  institution: string;
  degree: string;
  description: string;
  type: string;
  period: string;
  cgpa?: string;
  details: string;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  description: string;
  type: string;
  period: string;
  details: string;
  technologies: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
}
