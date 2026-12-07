export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  publishedAt?: string;
  url?: string;
  tags?: string[];
  readingTimeMin?: number;
  isDraft?: boolean;
}

/**
 * Blog Posts Data for Sahithya Hegde.
 *
 * Add your real published articles here. The Blogs window shows an empty
 * state and a call-to-action until entries are added.
 */
export const BLOG_POSTS: BlogPost[] = [
  // Example (remove isDraft and add a real URL when you publish):
  // {
  //   id: "first-post",
  //   title: "My First Post",
  //   summary: "A short description of the article.",
  //   publishedAt: "2024-11-01",
  //   url: "https://medium.com/@yourhandle/my-first-post",
  //   tags: ["Next.js", "TypeScript"],
  //   readingTimeMin: 5,
  // },
];
