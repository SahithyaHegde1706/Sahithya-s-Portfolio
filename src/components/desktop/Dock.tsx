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
      <nav aria-label="Social profiles">
        <ul className="flex items-center justify-center gap-3.5 sm:gap-4 md:gap-5 list-none p-0 m-0">
          <li>
            <SocialTile
              platform="linkedin"
              href="https://www.linkedin.com/in/sahithya-hegde-8ab113359"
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
              href="https://x.com/SahithyaHegde17"
              label="X (Twitter) Profile"
            />
          </li>
          <li>
            <SocialTile
              platform="leetcode"
              href="https://leetcode.com/u/SahithyaHegde1706/"
              label="LeetCode"
            />
          </li>
        </ul>
      </nav>
    </footer>
  );
}
