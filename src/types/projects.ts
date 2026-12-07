export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  /** Concise card summary displayed on the project grid card. */
  description: string;
  /** Optional extended project details displayed in the detail view. */
  details?: string;
  /** Optional local thumbnail path under public/projects/ (e.g. "/projects/cleancity.png"). */
  imagePath?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
}
