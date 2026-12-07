export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
}
