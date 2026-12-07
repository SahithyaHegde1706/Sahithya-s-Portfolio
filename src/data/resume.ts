import type { ResumeData } from "@/types/resume";

export const RESUME_DATA: ResumeData = {
  name: "Sahithya Hegde",
  title: "Full-Stack Developer",
  summary:
    "Currently pursuing a Bachelor of Engineering in Computer Engineering at Bharati Vidyapeeth College of Engineering. I enjoy building full-stack applications, exploring modern web technologies, participating in hackathons, and continuously improving my development skills through hands-on projects.",

  education: [
    {
      title: "Bachelor of Engineering in Computer Engineering",
      institution: "Bharati Vidyapeeth College of Engineering",
      degree: "B.E. Computer Engineering",
      description: "B.E. Computer Engineering at Bharati Vidyapeeth College of Engineering",
      type: "Education",
      period: "2024 – 2028",
      cgpa: "8.30",
      details:
        "Currently pursuing a Bachelor of Engineering in Computer Engineering with a strong focus on software development, data structures and algorithms, web technologies, databases, and modern full-stack development. Actively learning and building projects using the MERN stack, participating in hackathons, open-source programs.",
    },
  ],

  experience: [
    {
      role: "Full Stack Web Development Intern",
      organization: "ERP TITANS",
      description: "Full Stack Web Development Intern at ERP TITANS",
      type: "Internship",
      period: "1 September 2026 – 30 November 2026",
      details:
        "Successfully completed a three-month internship at ERP TITANS as a Web Development Intern. During this period, I worked on designing and developing the company's official website, erptitans.com, demonstrating technical skills, dedication and a strong willingness to learn.",
      technologies: [],
    },
    {
      role: "Web Development Intern",
      organization: "Innovexis",
      description: "Web Development Intern at Innovexis",
      type: "Internship",
      period: "15 January 2026 – 15 April 2026",
      details:
        "Worked as a Web Development Intern at Innovexis, contributing to both frontend and backend development. Built responsive user interfaces using React and modern web technologies while also working on backend functionality, API integration, database operations, and application logic.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Git",
        "GitHub",
      ],
    },
  ],
};
