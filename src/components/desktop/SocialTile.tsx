"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

export type SocialPlatform = "linkedin" | "github" | "twitter" | "leetcode" | "resume";

interface SocialTileProps {
  platform: SocialPlatform;
  href: string;
  label: string;
  /** For the resume tile, triggers a file download instead of opening a new tab. */
  download?: string;
}

export function SocialTile({ platform, href, label, download }: SocialTileProps) {
  const getPlatformConfig = () => {
    switch (platform) {
      case "linkedin":
        return {
          bg: "bg-[#2f8ed6]",
          textColor: "text-white",
          renderIcon: () => (
            <span className="font-sans font-bold text-xl leading-none select-none tracking-tight">
              in
            </span>
          ),
        };

      case "github":
        return {
          bg: "bg-[#23282d]",
          textColor: "text-white",
          renderIcon: () => (
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          ),
        };

      case "twitter":
        return {
          bg: "bg-[#111111]",
          textColor: "text-white",
          renderIcon: () => (
            // X (Twitter) logo — official SVG path
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          ),
        };

      case "leetcode":
        return {
          bg: "bg-[#faf7f0]",
          textColor: "text-[#111111]",
          renderIcon: () => (
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              {/* Upper-right bracket (black) */}
              <path
                d="M17.2 6.7L13.5 3.0L10.3 6.2"
                stroke="#111111"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Main tilted C curve (LeetCode orange) */}
              <path
                d="M7.7 8.8L4.7 11.8C4.1 12.4 4.1 13.3 4.7 13.9L12.1 21.3C12.7 21.9 13.6 21.9 14.2 21.3L19.5 16.0"
                stroke="#FFA116"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Middle horizontal dash (black) */}
              <path
                d="M11.0 12.8H19.8"
                stroke="#111111"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          ),
        };

      case "resume":
        return {
          bg: "bg-[#e07a38]",
          textColor: "text-white",
          renderIcon: () => (
            <FileDown className="w-6 h-6" aria-hidden="true" />
          ),
        };
    }
  };

  const config = getPlatformConfig();

  // Shared visual classes
  const tileClass = `relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${config.bg} ${config.textColor} border-2 border-[#242920] shadow-[2.5px_2.5px_0px_rgba(36,41,32,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer select-none transition-shadow hover:shadow-[3px_4px_0px_rgba(36,41,32,0.5)]`;

  // Tooltip text
  const tooltip = label;

  return (
    <motion.a
      href={href}
      // Resume tile: trigger browser download; external links open in a new tab
      {...(download
        ? { download }
        : { target: "_blank", rel: "noopener noreferrer" })}
      aria-label={label}
      title={tooltip}
      whileHover={{ y: -4, scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 450, damping: 25 }}
      className={tileClass}
    >
      {/* Subtle top inner shine */}
      <div className="absolute inset-x-2 top-1 h-[2px] bg-white/20 rounded-full pointer-events-none" />
      {config.renderIcon()}
    </motion.a>
  );
}
