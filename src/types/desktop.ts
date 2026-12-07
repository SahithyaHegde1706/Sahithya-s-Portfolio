export type WindowId =
  | "profile"
  | "projects"
  | "contact"
  | "resume"
  | "skills"
  | "education"
  | "hackathons"
  | "blogs"
  | null;

export interface DesktopIconItem {
  id: NonNullable<WindowId>;
  label: string;
  type: "badge" | "folder";
  positionClass: string;
}

export interface SocialLinkItem {
  id: string;
  name: string;
  href: string;
  bgColor: string;
  label: string;
}
