import type { ProjectItem } from "@/types/projects";

export const PROJECTS: ProjectItem[] = [
  {
    id: "skillbridge",
    name: "SkillBridge",
    tagline: "Freelance Marketplace",
    description:
      "A platform connecting freelance developers and clients with job postings, proposal management, and contract workflows.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    badge: "Full-Stack",
  },
  {
    id: "signly",
    name: "Signly",
    tagline: "Document Signing Platform",
    description:
      "A streamlined digital document workflow tool enabling users to review, sign, and securely manage PDF agreements.",
    technologies: ["React", "TypeScript", "Canvas API", "Node.js", "Express"],
    badge: "Web App",
  },
  {
    id: "cloudnest",
    name: "CloudNest",
    tagline: "Cloud Storage Platform",
    description:
      "A secure file management platform supporting file uploads, hierarchical folders, and permission-based sharing.",
    technologies: ["React", "TypeScript", "AWS S3", "Node.js", "MongoDB"],
    badge: "Cloud / DevOps",
  },
  {
    id: "trackflow",
    name: "TrackFlow",
    tagline: "Kanban Task Management",
    description:
      "A visual workflow application offering drag-and-drop boards, column customization, sprint tracking, and task priorities.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    badge: "Productivity",
  },
  {
    id: "cleancity",
    name: "CleanCity",
    tagline: "Smart City Issue-Reporting",
    description:
      "A civic engagement portal allowing residents to report municipal infrastructure issues with location coordinates and tracking.",
    technologies: ["React", "TypeScript", "Leaflet / Maps", "REST API", "Tailwind CSS"],
    badge: "Civic Tech",
  },
  {
    id: "sketchflow",
    name: "SketchFlow",
    tagline: "Interactive Drawing Canvas",
    description:
      "A responsive browser-based whiteboard tool equipped with freehand brush tools, geometrical shapes, and PNG export.",
    technologies: ["HTML5 Canvas", "TypeScript", "WebSockets", "CSS Modules"],
    badge: "Canvas / Creative",
  },
  {
    id: "blockforge",
    name: "BlockForge",
    tagline: "Blockchain Learning Project",
    description:
      "An educational playground exploring decentralized ledgers, cryptographic block hashing, and smart contract execution.",
    technologies: ["Solidity", "TypeScript", "Ethers.js", "Hardhat", "React"],
    badge: "Web3",
  },
  {
    id: "syncspace",
    name: "SyncSpace",
    tagline: "Group Study Workspace",
    description:
      "A collaborative virtual study room providing synchronized timers, markdown notes, and focused co-working sessions.",
    technologies: ["Next.js", "TypeScript", "Socket.io", "Tailwind CSS"],
    badge: "Collaboration",
  },
];
