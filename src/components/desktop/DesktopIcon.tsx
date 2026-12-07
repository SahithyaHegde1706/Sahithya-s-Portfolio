"use client";

import React from "react";
import { motion } from "framer-motion";
import { RetroFolderIcon } from "./RetroFolderIcon";
import type { WindowId } from "@/types/desktop";

interface DesktopIconProps {
  id: NonNullable<WindowId>;
  label: string;
  isActive?: boolean;
  onClick: (id: NonNullable<WindowId>) => void;
}

export function DesktopIcon({
  id,
  label,
  isActive = false,
  onClick,
}: DesktopIconProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onClick(id)}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      aria-label={`Open ${label} window`}
      aria-pressed={isActive}
      className={`group flex w-full max-w-[10.5rem] flex-col items-center gap-1.5 p-2 rounded-lg cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#6f785b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4efe4] ${
        isActive ? "bg-[rgba(111,120,91,0.12)]" : "hover:bg-[rgba(111,120,91,0.06)]"
      }`}
    >
      <div className="relative flex items-center justify-center drop-shadow-[2px_3px_0px_rgba(44,50,36,0.25)]">
        <RetroFolderIcon size={54} />
      </div>
      <span className="max-w-full text-center text-xs sm:text-sm font-medium text-[#343b2a] tracking-wide select-none group-hover:text-[#1d2217] transition-colors break-words leading-tight">
        {label}
      </span>
    </motion.button>
  );
}
