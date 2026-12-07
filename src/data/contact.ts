import type { ContactConfig } from "@/types/contact";

export const CONTACT_CONFIG: ContactConfig = {
  headline: "Let's connect and build something meaningful.",
  invitation:
    "Whether you'd like to collaborate on an open-source project, discuss a full-stack opportunity, or simply say hello — my inbox is always open.",
  
    email: "sahithyahegde2917@gmail.com",
  isEmailConfigured: true,

  location: "Open to Remote & Global Collaborations",

  channels: [
    {
      id: "github",
      label: "GitHub",
      platform: "GitHub Profile",
      handle: "@SahithyaHegde1706",
      url: "https://github.com/SahithyaHegde1706",
      isConfigured: true,
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      platform: "Professional Network",
      handle: "in/sahithya-hegde-8ab113359",
      url: "https://www.linkedin.com/in/sahithya-hegde-8ab113359",
      isConfigured: true,
      icon: "linkedin",
    },
    {
      id: "twitter",
      label: "Twitter / X",
      platform: "Tech & Dev Community",
      handle: "@SahithyaHegde17",
      url: "https://x.com/SahithyaHegde17",
      isConfigured: true,
      icon: "twitter",
    },
  ],
};
