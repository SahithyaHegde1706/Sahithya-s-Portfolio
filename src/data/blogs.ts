export interface BlogPostImage {
  /** Replace with a local image path in public/ (e.g. "/images/unstop-goodies.jpg") when ready. */
  src?: string;
  alt: string;
  placeholderTitle: string;
  placeholderHint?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  /** Easily editable field for competition/achievement rank (e.g. "Top 5" vs "Top 10"). */
  achievementRank?: string;
  tags?: string[];
  image?: BlogPostImage;
  url?: string;
  readingTimeMin?: number;
}

/**
 * Editable achievement rank for CodeClash 2025.
 * Note: Original social post mentions "Top 5", while the certificate image displays "Top 10".
 */
const CODECLASH_ACHIEVEMENT_RANK = "Top 5";

/**
 * Blog Posts Data for Sahithya Hegde.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "unstop-appreciation-goodies",
    title: "A Little Appreciation Goes a Long Way! ✨",
    category: "Achievement",
    date: "30 November",
    summary:
      "Received some amazing goodies from Unstop as a token of appreciation for consistency and continuous participation. Grateful for the recognition and motivation to keep going! 💙",
    tags: ["Unstop", "Consistency", "KeepLearning"],
    image: {
      src: "/blogs/unstop-goodies.jpg",
      alt: "Unstop appreciation goodies photograph",
      placeholderTitle: "Unstop Goodies Photo Placeholder",
      placeholderHint: "Add your Unstop goodies image path in src/data/blogs.ts",
    },
  },
  {
    id: "codeclash-2025-journey",
    title: "My CodeClash 2025 Journey 🚀",
    category: "Competition",
    date: "15 September 2025",
    achievementRank: CODECLASH_ACHIEVEMENT_RANK,
    summary: `On 15th September 2025, I participated in CodeClash.\n\nAmong 250+ participants, I made it to the Top 30 and eventually secured a ${CODECLASH_ACHIEVEMENT_RANK} position! Grateful for the experience! 💻`,
    tags: ["CodeClash", "CodingCompetition"],
    image: {
      src: "/blogs/code-clash-certificate.webp",
      alt: "Code Clash 2025 certificate photograph",
      placeholderTitle: "CodeClash Certificate & Event Photos Placeholder",
      placeholderHint: "Add your CodeClash certificate/event image path in src/data/blogs.ts",
    },
  },
];
