import React from "react";

interface ProfileIconProps {
  className?: string;
  size?: number;
}

export function ProfileIcon({ className = "", size = 52 }: ProfileIconProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center rounded-xl bg-[#444d3a] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.35)] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Inner subtle border line */}
      <div className="absolute inset-[2px] rounded-[9px] border border-[#687557] pointer-events-none" />

      {/* Retro typography emblem */}
      <span className="font-serif font-bold text-2xl text-[#f5f1e6] leading-none tracking-normal">
        h
      </span>
    </div>
  );
}
