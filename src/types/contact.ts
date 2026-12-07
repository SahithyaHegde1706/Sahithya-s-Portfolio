export interface ContactChannel {
  id: string;
  label: string;
  platform: string;
  handle: string;
  url: string;
  isConfigured: boolean;
  description?: string;
  icon: "mail" | "linkedin" | "github" | "twitter" | "globe";
}

export interface ContactConfig {
  headline: string;
  invitation: string;
  email: string;
  isEmailConfigured: boolean;
  location: string;
  channels: ContactChannel[];
}
