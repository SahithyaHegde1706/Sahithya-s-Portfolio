import React from "react";

interface RetroFolderIconProps {
  className?: string;
  size?: number;
}

export function RetroFolderIcon({ className = "", size = 56 }: RetroFolderIconProps) {
  return (
    <svg
      width={size}
      height={Math.round((size * 46) / 54)}
      viewBox="0 0 54 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none transition-transform ${className}`}
      aria-hidden="true"
    >
      {/* Back folder tab and body */}
      <path
        d="M3 10C3 8.34315 4.34315 7 6 7H18L23 12H48C49.6569 12 51 13.3431 51 15V38C51 39.6569 49.6569 41 48 41H6C4.34315 41 3 39.6569 3 38V10Z"
        fill="#E5B932"
        stroke="#2C3224"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Blue document insert peeking out */}
      <rect
        x="13"
        y="4"
        width="27"
        height="18"
        rx="2"
        fill="#5D93CE"
        stroke="#2C3224"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* White document label on the blue sheet */}
      <rect x="17" y="8" width="10" height="3" rx="1" fill="#FFFFFF" opacity="0.9" />

      {/* Front folder flap */}
      <path
        d="M3 18C3 16.3431 4.34315 15 6 15H48C49.6569 15 51 16.3431 51 18V38C51 40.2091 49.2091 42 47 42H7C4.79086 42 3 40.2091 3 38V18Z"
        fill="#F6D258"
        stroke="#2C3224"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Subtle folder highlight line for retro depth */}
      <path
        d="M6 18H48"
        stroke="#FDF0AA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
