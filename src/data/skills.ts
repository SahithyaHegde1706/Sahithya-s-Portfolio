export interface SkillCategory {
  category: string;
  icon: string;
  color: string;
  skills: string[];
}

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Frontend",
    icon: "Code2",
    color: "#e07a38",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend & Databases",
    icon: "Layers",
    color: "#2f8ed6",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    category: "Tools & Platforms",
    icon: "Server",
    color: "#6f785b",
    skills: ["Git", "GitHub", "VS Code", "Figma"],
  },
];
