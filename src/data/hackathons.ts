export interface HackathonSubsection {
  heading: string;
  paragraphs: string[];
}

export interface HackathonSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  trailingParagraphs?: string[];
  subsections?: HackathonSubsection[];
  renderTechnologies?: boolean;
}

export interface HackathonEntry {
  id: string;
  title: string;
  date?: string;
  shortDescription: string;
  achievement?: string;
  /** Optional local image path under public/hackathons/ (e.g. "/hackathons/code-clash.webp"). */
  imagePath?: string;
  /** Optional certificate image URL. */
  certificateUrl?: string;
  imagePlaceholderLabel?: string;
  technologies?: string[];
  sections: HackathonSection[];
}

export interface HackathonsData {
  hackathons: HackathonEntry[];
}

/**
 * Hackathons & Participation Data for Sahithya Hegde.
 *
 * To use local images, place files inside `public/hackathons/`
 * and set `imagePath` (for example: "/hackathons/code-clash.webp").
 */
export const HACKATHONS_DATA: HackathonsData = {
  hackathons: [
    {
      id: "code-clash",
      title: "Code Clash",
      date: "15 September 2025",
      shortDescription:
        "Secured 5th Rank in Code Clash, demonstrating problem-solving skills in a competitive environment.",
      achievement: "5th Rank",
      imagePath: "/hackathons/code-clash.webp",
      certificateUrl: "https://www.sahithyahegde.in/achievements/code-clash.webp",
      imagePlaceholderLabel: "Code Clash Certificate / Event Image",
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "Code Clash was a competitive multi-round technical competition that challenged participants across problem-solving, programming fundamentals, databases, aptitude, and Data Structures & Algorithms. For me, it felt less like a standard event and more like a focused test of how well I could stay sharp, adaptable, and consistent under pressure.",
          ],
        },
        {
          heading: "Round 1 - Online Qualification",
          paragraphs: [
            "The first round was conducted online and consisted of 50 multiple-choice questions to be completed within 50 minutes. The questions covered Data Structures & Algorithms, programming languages such as C, Java, and Python, SQL and database concepts, aptitude, logical reasoning, and general problem solving.",
            "Only the Top 30 candidates qualified for the offline round, so this stage demanded both speed and accuracy. I was able to perform well enough to secure a place among the shortlisted participants and move on to the finals.",
          ],
        },
        {
          heading: "Round 2 - Offline Finals",
          paragraphs: [
            "The offline finals were divided into multiple stages, each designed to test a different part of technical problem solving. This phase felt more intense because every round required quick thinking, clear reasoning, and the ability to stay composed while the difficulty increased.",
          ],
          subsections: [
            {
              heading: "Technical Problem Solving Round",
              paragraphs: [
                "The first offline round consisted of a mix of technical and logical questions that tested analytical thinking, programming knowledge, and problem-solving ability under pressure. It pushed me to stay focused and approach each challenge methodically rather than rushing into answers.",
              ],
            },
            {
              heading: "SQL & Database Round",
              paragraphs: [
                "The second round focused on SQL queries, database concepts, data retrieval, and optimization problems. Accuracy and efficiency both mattered here, and performing well in this stage was important because only the Top 10 participants across the first two offline rounds advanced further.",
              ],
            },
            {
              heading: "DSA Final Round",
              paragraphs: [
                "The final round centered on Data Structures & Algorithms and required strong analytical thinking along with efficient solution strategies. Reaching this round and finishing in the top ranks made the experience especially meaningful because it reflected consistency across every stage of the competition.",
              ],
            },
          ],
        },
        {
          heading: "Experience & Learnings",
          paragraphs: [
            "This competition strengthened my understanding of Data Structures & Algorithms, SQL, aptitude-based problem solving, and technical assessment patterns across multiple rounds.",
            "It also improved my ability to stay accurate, think analytically under pressure, and perform effectively within strict time limits.",
          ],
        },
      ],
    },
    {
      id: "hackhive-2-0",
      title: "HackHive 2.0",
      date: "6 March 2026",
      shortDescription:
        "Participated in HackHive 2.0, a team-based hackathon where we designed YojanaSathi to improve accessibility to government welfare schemes.",
      imagePath: "/hackathons/hackhive.webp",
      certificateUrl: "https://www.sahithyahegde.in/achievements/hackhive.webp",
      imagePlaceholderLabel: "HackHive 2.0 Certificate / Event Image",
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "HackHive 2.0 was a team-based hackathon focused on solving real-world problems through innovation and technology. Our team worked collaboratively to design and present a solution aimed at improving accessibility to government welfare schemes.",
          ],
        },
        {
          heading: "Round 1 - Online Screening",
          paragraphs: [
            "The first round consisted of an online PPT submission. Teams were required to select a domain and problem statement from the organizers' provided list and propose an innovative solution.",
            "Our team selected the Smart Living & Consumer Tech domain and chose the problem statement Government Scheme Eligibility Discovery Tool. Out of all participating teams, only 27 teams were shortlisted for the offline round, and our solution successfully qualified for the next stage.",
          ],
        },
        {
          heading: "Our Solution - YojanaSathi",
          paragraphs: [
            "We proposed YojanaSathi, a platform designed to help citizens discover government schemes they are eligible for through a simple and user-friendly process.",
            "The idea focused on quiz-based eligibility discovery, personalized scheme recommendations, multilingual support, a rule-based filtering system, and simplified access to welfare information. The goal was to reduce confusion around eligibility criteria and make government schemes more accessible to citizens, especially students, senior citizens, women, farmers, and low-income families.",
          ],
        },
        {
          heading: "Technical Approach",
          paragraphs: [
            "The proposed solution was designed using React.js, Tailwind CSS, Node.js, Express.js, MongoDB Atlas, and deployment platforms like Vercel and Render.",
            "At the core of the system was a rule-based engine that matched user responses with relevant government schemes and generated personalized recommendations in a structured and accessible way.",
          ],
        },
        {
          heading: "Round 2 - Offline Hackathon",
          paragraphs: [
            "After qualifying through the PPT screening round, our team advanced to the offline stage where we presented the idea, discussed the implementation approach, and showcased the proposed solution.",
            "Although we did not secure a winning position, the experience gave me valuable exposure to team collaboration, idea validation, presentation skills, problem analysis, and solution design under competitive constraints.",
          ],
        },
        {
          heading: "Learnings",
          paragraphs: [
            "HackHive 2.0 helped me improve team collaboration and communication while working through a shared problem-solving process.",
            "It also strengthened my ability to analyze problem statements, think in terms of product design, present ideas clearly, and plan real-world application architecture under competitive constraints.",
          ],
        },
      ],
    },
    {
      id: "hack-with-mumbai-2-0",
      title: "Hack With Mumbai 2.0",
      date: "7–8 February 2026",
      shortDescription:
        "Participated in Hack With Mumbai 2.0, where our team built City Shield, a Smart Civic Issue Reporting System.",
      imagePath: "/hackathons/hack-with-mumbai.webp",
      certificateUrl: "https://www.sahithyahegde.in/achievements/hack-with-mumbai.webp",
      imagePlaceholderLabel: "Hack With Mumbai 2.0 Certificate / Event Image",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "JWT Authentication",
        "Multer",
      ],
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "Hack With Mumbai 2.0 was a 30-hour team-based hackathon where participants worked on solving real-world problems through technology. During the event, our team developed City Shield, a Smart Civic Issue Reporting System designed to improve communication between citizens and municipal authorities.",
          ],
        },
        {
          heading: "Problem Statement",
          paragraphs: [
            "Many civic issues such as potholes, garbage accumulation, broken street lights, water leakage, and public safety concerns often go unreported or face delays because reporting systems are fragmented and inefficient.",
            "Our challenge was to design a centralized platform that would allow citizens to report issues efficiently while enabling authorities to track, prioritize, and resolve complaints more effectively.",
          ],
        },
        {
          heading: "Our Solution - City Shield",
          paragraphs: [
            "City Shield is a web-based civic issue reporting platform that allows citizens to report civic issues, upload images as evidence, track complaint status, and receive updates on issue resolution.",
            "On the authority side, the platform supports a centralized dashboard where reports can be monitored, prioritized based on severity, and managed more efficiently throughout the resolution process.",
          ],
        },
        {
          heading: "Mentorship & Development Process",
          paragraphs: [
            "Throughout the hackathon, multiple mentoring rounds were conducted. Mentors regularly reviewed our project's progress, evaluated our implementation approach, and provided suggestions for improvement.",
            "These sessions helped us refine the solution, improve our presentation, and better understand how to approach real-world problem statements within a limited timeframe.",
          ],
        },
        {
          heading: "Technologies Used",
          renderTechnologies: true,
        },
        {
          heading: "Learnings",
          paragraphs: [
            "Hack With Mumbai 2.0 gave me valuable experience in team collaboration under time constraints while building a solution for a real-world civic problem.",
            "It also strengthened my product planning, feature prioritization, ability to work with mentor feedback, and project presentation and communication skills.",
          ],
        },
      ],
    },
    {
      id: "bv-hacks-1-0",
      title: "BV Hacks 1.0",
      date: "28 March 2025",
      shortDescription:
        "BV Hacks 1.0 was my first-ever hackathon experience and a significant milestone in my development journey.",
      imagePath: "/hackathons/bv-hacks.webp",
      imagePlaceholderLabel: "BV Hacks 1.0 Event Image Placeholder",
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "BV Hacks 1.0 was my first-ever hackathon experience, making it a significant milestone in my development journey. The event brought together students to solve real-world challenges through innovation, teamwork, and technology.",
            "As my first hackathon, it introduced me to competitive problem-solving, collaborative development, and the process of transforming ideas into practical solutions within a limited timeframe.",
          ],
        },
        {
          heading: "Problem Statement",
          paragraphs: [
            "Our team selected a problem statement under the Smart Campus and Student Services domain.",
            "The objective was to develop an innovative solution that could enhance campus life and improve student services through technology. The focus was on identifying challenges faced by students in their day-to-day academic journey and proposing a practical solution that could create a more connected, efficient, and student-friendly campus experience.",
          ],
        },
        {
          heading: "Experience",
          paragraphs: [
            "As this was my first hackathon, the experience was both exciting and educational. Working alongside teammates, I participated in brainstorming sessions, idea validation, problem analysis, and solution planning.",
            "The event provided valuable exposure to the complete hackathon workflow, from understanding a problem statement and generating ideas to collaborating with a team and presenting a solution within a limited timeframe.",
          ],
        },
        {
          heading: "Learnings",
          bullets: [
            "Team collaboration and communication",
            "Problem-solving and critical thinking",
            "Idea generation and solution design",
            "Working under time constraints",
          ],
          trailingParagraphs: [
            "Through BV Hacks 1.0, I gained valuable experience in team collaboration and communication, problem-solving, idea generation, and presenting solutions within a hackathon setting.",
          ],
        },
        {
          heading: "Reflection",
          paragraphs: [
            "BV Hacks 1.0 marked the beginning of my hackathon journey. It introduced me to competitive problem-solving, collaborative development, and the excitement of building solutions for real-world challenges.",
            "The lessons I learned from this event motivated me to continue participating in hackathons and improving both my technical and teamwork skills.",
          ],
        },
      ],
    },
    {
      id: "build-and-grow-ai-hackathon-2-0",
      title: "Build and Grow AI Hackathon 2.0",
      shortDescription:
        "Participated in Build and Grow AI Hackathon 2.0, where our team proposed AI Study Companion for Students, an EduTech solution focused on personalized AI-assisted learning.",
      imagePath: "/hackathons/build-and-grow-ai.webp",
      certificateUrl: "https://www.sahithyahegde.in/achievements/build-and-grow-ai.jpeg",
      imagePlaceholderLabel: "Build and Grow AI Hackathon 2.0 Certificate / Event Image",
      technologies: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Artificial Intelligence APIs",
      ],
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "Build and Grow AI Hackathon 2.0 was a team-based hackathon focused on developing innovative AI-powered solutions for real-world problems. During the event, our team worked on an EduTech solution called AI Study Companion for Students, designed to help students improve their learning experience through personalized AI assistance.",
          ],
        },
        {
          heading: "Problem Statement",
          paragraphs: [
            "Many students struggle with identifying what to study, how to revise effectively, and understanding why they are weak in specific topics. Traditional learning methods often lack personalization, making it difficult for students to focus on areas that need improvement.",
          ],
        },
        {
          heading: "Our Solution - AI Study Companion for Students",
          paragraphs: [
            "We proposed an AI-powered web application that acts as a personal study assistant for students.",
            "The platform was designed to explain topics using AI, generate quizzes automatically, provide personalized study recommendations, and help students improve their understanding through interactive learning. The goal was to create a practical and scalable solution that could support students in their daily academic journey.",
          ],
        },
        {
          heading: "MVP Features",
          paragraphs: [
            "The initial version of the platform included user authentication for login and signup, a topic input system, AI-powered topic explanations, automatic quiz generation, and a basic student dashboard.",
          ],
        },
        {
          heading: "Future Enhancements",
          paragraphs: [
            "Planned future features included progress tracking, weak area detection, personalized daily study plans, and PDF notes upload with AI-generated summaries.",
          ],
        },
        {
          heading: "Technologies Used",
          renderTechnologies: true,
        },
        {
          heading: "Learnings",
          bullets: [
            "Designing AI-powered products",
            "Problem analysis and solution planning",
            "Team collaboration",
            "Product thinking and feature prioritization",
            "Building practical EduTech solutions",
            "Valuable exposure to AI product development and how artificial intelligence can solve educational challenges, even though our team did not secure a winning position.",
          ],
          trailingParagraphs: [
            "Build and Grow AI Hackathon 2.0 strengthened my understanding of AI product design, collaborative problem solving, and practical EduTech solution planning.",
            "The experience also gave me valuable exposure to feature prioritization and using artificial intelligence to address real educational challenges.",
          ],
        },
      ],
    },
    {
      id: "simverse-hackathon",
      title: "Simverse Hackathon",
      date: "9–10 January 2026",
      shortDescription:
        "Participated in Simverse Hackathon, a fast-paced innovation challenge focused on MVP development, teamwork, and product execution.",
      imagePath: "/hackathons/simverse.webp",
      imagePlaceholderLabel: "Simverse Hackathon Image Placeholder",
      sections: [
        {
          heading: "Overview",
          paragraphs: [
            "Simverse Hackathon was a fast-paced innovation challenge where participants were required to transform ideas into working solutions within a short timeframe. The event focused on problem-solving, rapid development, teamwork, and product execution.",
            "The hackathon followed a multi-stage submission process, encouraging teams to move from idea validation to MVP development and final implementation.",
          ],
        },
        {
          heading: "Hackathon Journey",
          subsections: [
            {
              heading: "Stage 1 - Problem Statement & Idea Submission",
              paragraphs: [
                "The first stage required teams to identify a problem, propose an innovative solution, and submit a presentation outlining the idea, implementation approach, and expected impact. This phase focused on problem analysis, solution design, and validating the feasibility of the proposed concept.",
              ],
            },
            {
              heading: "Stage 2 - MVP Development",
              paragraphs: [
                "After idea submission, teams were required to develop a Minimum Viable Product demonstrating the core functionality of their solution. The submission included an MVP demonstration, a public GitHub repository, and a deployed application or demo video. This stage emphasized rapid prototyping, feature prioritization, and practical implementation.",
              ],
            },
            {
              heading: "Stage 3 - Final Submission",
              paragraphs: [
                "The final stage involved submitting the completed solution along with demonstrations and deployment links. Teams were evaluated on implementation quality, functionality, execution, and overall presentation of the project.",
              ],
            },
          ],
        },
        {
          heading: "Experience",
          paragraphs: [
            "Participating in Simverse Hackathon provided valuable experience in building solutions under strict deadlines while collaborating with teammates and managing development priorities.",
            "The event encouraged quick decision-making, effective teamwork, and balancing innovation with practical implementation.",
          ],
        },
        {
          heading: "Learnings",
          bullets: [
            "Product ideation and validation",
            "MVP development",
            "Rapid prototyping",
            "Team collaboration",
            "Project presentation",
            "Time management under pressure",
          ],
          trailingParagraphs: [
            "Although our team did not secure a winning position, the hackathon was a valuable learning experience that strengthened my development workflow, teamwork skills, and ability to build and deliver solutions within limited time constraints.",
          ],
        },
      ],
    },
  ],
};
