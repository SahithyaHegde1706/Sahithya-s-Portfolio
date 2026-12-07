import React from "react";
import { SocialTile } from "./SocialTile";

interface DockProps {
  className?: string;
}

export function Dock({ className = "" }: DockProps) {
  return (
    <footer
      role="contentinfo"
      aria-label="Social media dock"
      className={`w-full bg-[#6f785b] border-y-2 border-[#363d2e] py-3.5 sm:py-4 flex items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] ${className}`}
    >
      <nav aria-label="Social profiles and resume">
        <ul className="flex items-center justify-center gap-3.5 sm:gap-4 md:gap-5 list-none p-0 m-0">
          <li>
            <SocialTile
              platform="linkedin"
              href="https://linkedin.com/in/sahithya-hegde"
              label="LinkedIn Profile"
            />
          </li>
          <li>
            <SocialTile
              platform="github"
              href="https://github.com/SahithyaHegde1706"
              label="GitHub Profile"
            />
          </li>
          <li>
            <SocialTile
              platform="twitter"
              href="https://x.com/sahithya_dev"
              label="X (Twitter) Profile"
            />
          </li>
          <li>
            {/* Resume: uses download anchor — place your PDF at public/resume.pdf */}
            <SocialTile
              platform="resume"
              href="/resume.pdf"
              label="Download Resume PDF"
              download="Sahithya_Hegde_Resume.pdf"
            />
          </li>
        </ul>
      </nav>
    </footer>
  );
}
