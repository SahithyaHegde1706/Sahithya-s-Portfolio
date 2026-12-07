export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationEntry {
  degree: string;
  description: string;
  type: string;
  period: string;
  cgpa?: string;
  details: string;
}

export interface ExperienceEntry {
  role: string;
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
