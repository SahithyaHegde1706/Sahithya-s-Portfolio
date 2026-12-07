import type { ProjectItem } from "@/types/projects";

/**
 * Ordered list of featured projects for the Projects window.
 *
 * To add project thumbnails, place images inside `public/projects/`
 * and set `imagePath` (for example: "/projects/cleancity.png").
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "cleancity",
    name: "CleanCity",
    tagline: "Smart City Issue-Reporting",
    description:
      "An AI-powered civic issue reporting platform that helps citizens report public infrastructure problems with image, voice, and location-based tracking.",
    details:
      "A civic engagement portal allowing residents to report municipal infrastructure issues with location coordinates and tracking.",
    imagePath: "/projects/cleancity.png",
    technologies: ["React", "TypeScript", "Leaflet / Maps", "REST API", "Tailwind CSS"],
    githubUrl: "https://github.com/SahithyaHegde1706/CleanCity",
    liveUrl: "https://clean-city-mu.vercel.app/",
    badge: "AI / Civic Tech",
  },
  {
    id: "syncspace",
    name: "SyncSpace",
    tagline: "Group Study Workspace",
    description:
      "An AI-powered collaborative workspace combining project management, task tracking, real-time communication, and intelligent assistance.",
    details:
      "A collaborative virtual study room providing synchronized timers, markdown notes, and focused co-working sessions.",
    imagePath: "/projects/syncspace.png",
    technologies: ["Next.js", "TypeScript", "Socket.io", "Tailwind CSS"],
    githubUrl: "https://github.com/SahithyaHegde1706/SyncSpace",
    liveUrl: "https://sync-space-hazel.vercel.app/",
    badge: "AI / Collaboration",
  },
  {
    id: "webchat",
    name: "WebChat",
    tagline: "Real-Time Room Chat",
    description:
      "A real-time room-based chat application featuring instant WebSocket messaging, live user tracking, and responsive communication.",
    imagePath: "/projects/webchat.png",
    technologies: ["React", "TypeScript", "WebSockets", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/SahithyaHegde1706/WebChat",
    liveUrl: "https://web-chat-five-flame.vercel.app/",
    badge: "Real-Time",
  },
  {
    id: "lifeos",
    name: "LifeOS",
    tagline: "AI Personal Productivity",
    description:
      "An AI-powered personal productivity platform to track habits, manage goals, plan activities, and improve daily productivity.",
    imagePath: "/projects/lifeos.png",
    technologies: ["Next.js", "TypeScript", "AI APIs", "Tailwind CSS"],
    githubUrl: "https://github.com/SahithyaHegde1706/LifeOS",
    liveUrl: "https://life-os-one-ruby.vercel.app/",
    badge: "AI / Productivity",
  },
  {
    id: "sketchflow",
    name: "SketchFlow",
    tagline: "Interactive Drawing Canvas",
    description:
      "A real-time collaborative whiteboard application featuring interactive drawing tools, live cursors, and synchronized canvas updates.",
    details:
      "A responsive browser-based whiteboard tool equipped with freehand brush tools, geometrical shapes, and PNG export.",
    imagePath: "/projects/sketchflow.png",
    technologies: ["HTML5 Canvas", "TypeScript", "WebSockets", "CSS Modules"],
    githubUrl: "https://github.com/SahithyaHegde1706/SketchFlow",
    liveUrl: "https://sketch-flow-three.vercel.app/",
    badge: "Real-Time / Canvas",
  },
  {
    id: "erptitans",
    name: "ERPTitans",
    tagline: "Corporate ERP Consulting",
    description:
      "A professional corporate website showcasing ERP consulting, implementation, recovery, and optimization services.",
    imagePath: "/projects/erptitans.png",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/SahithyaHegde1706/erptitans-website",
    liveUrl: "https://erptitans.vercel.app/",
    badge: "Full-Stack",
  },
  {
    id: "cloudnest",
    name: "CloudNest",
    tagline: "Cloud Storage Platform",
    description:
      "A cloud-based file storage platform featuring secure uploads, file sharing, version history, and storage management.",
    details:
      "A secure file management platform supporting file uploads, hierarchical folders, and permission-based sharing.",
    imagePath: "/projects/cloudnest.png",
    technologies: ["React", "TypeScript", "AWS S3", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/SahithyaHegde1706/CloudNest",
    liveUrl: "https://cloud-nest-i6jy.vercel.app/",
    badge: "Cloud / DevOps",
  },
  {
    id: "signly",
    name: "Signly",
    tagline: "Document Signing Platform",
    description:
      "A digital document signing platform featuring PDF uploads, customizable signatures, drag-and-drop signing, and secure audit tracking.",
    details:
      "A streamlined digital document workflow tool enabling users to review, sign, and securely manage PDF agreements.",
    imagePath: "/projects/signly.png",
    technologies: ["React", "TypeScript", "Canvas API", "Node.js", "Express"],
    githubUrl: "https://github.com/SahithyaHegde1706/Signly_Signature",
    liveUrl: "https://signly-signature.vercel.app/",
    badge: "Full-Stack",
  },
  {
    id: "trackflow",
    name: "TrackFlow",
    tagline: "Kanban Task Management",
    description:
      "A project management and issue tracking platform featuring Kanban boards, real-time collaboration, ticket management, and analytics.",
    details:
      "A visual workflow application offering drag-and-drop boards, column customization, sprint tracking, and task priorities.",
    imagePath: "/projects/trackflow.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/SahithyaHegde1706/trackflow",
    liveUrl: "https://trackflow-seven-eosin.vercel.app/",
    badge: "Productivity",
  },
  {
    id: "skillbridge",
    name: "SkillBridge",
    tagline: "Freelance Marketplace",
    description:
      "A freelance marketplace connecting clients and freelancers with gig management, order tracking, reviews, and admin controls.",
    details:
      "A platform connecting freelance developers and clients with job postings, proposal management, and contract workflows.",
    imagePath: "/projects/skillbridge.png",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/SahithyaHegde1706/skillbridge",
    liveUrl: "https://skillbridge-cyan.vercel.app/",
    badge: "Full-Stack",
  },
];
