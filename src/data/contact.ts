import type { ContactConfig } from "@/types/contact";

/**
 * Contact Configuration for Sahithya's Portfolio.
 * 
 * Update this file to configure your email, social profile URLs, and handles.
 * Set `isConfigured: true` when you supply your real links.
 */
export const CONTACT_CONFIG: ContactConfig = {
  headline: "Let's connect and build something meaningful.",
  invitation:
    "Whether you'd like to collaborate on an open-source project, discuss a full-stack opportunity, or simply say hello — my inbox is always open.",
  
  // Update this to your real email address
  email: "sahithya.placeholder@example.com",
  isEmailConfigured: false, // Set to true after adding your email

  location: "Open to Remote & Global Collaborations",

  channels: [
    {
      id: "github",
      label: "GitHub",
      platform: "GitHub Profile",
      handle: "@SahithyaHegde1706",
      url: "https://github.com/SahithyaHegde1706",
      isConfigured: true,
      description: "Explore code repositories, contributions, and open-source projects.",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      platform: "Professional Network",
      handle: "in/sahithya-hegde-8ab113359",
      url: "https://www.linkedin.com/in/sahithya-hegde-8ab113359",
      isConfigured: true,
      description: "Connect for professional updates, career history, and endorsements.",
      icon: "linkedin",
    },
    {
      id: "twitter",
      label: "Twitter / X",
      platform: "Tech & Dev Community",
      handle: "@SahithyaHegde17",
      url: "https://x.com/SahithyaHegde17",
      isConfigured: true,
      description: "Following modern frontend trends, Web3 insights, and DevOps practices.",
      icon: "twitter",
    },
  ],
};
