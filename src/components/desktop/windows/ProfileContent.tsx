"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Download, Mail, User } from "lucide-react";
import type { WindowId } from "@/types/desktop";

interface ProfileContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function ProfileContent({ onNavigate, onClose }: ProfileContentProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-5">
      {/* Top Header Card: Avatar + Headline */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
        {/* Profile Avatar with Graceful Fallback */}
        <div className="relative shrink-0">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#dfd6c3] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.35)] overflow-hidden flex items-center justify-center relative">
            {!imgError ? (
              // Attempts to load user profile photo if provided in public/
              <Image
                src="/profile.jpg"
                alt="Sahithya Hegde profile photo"
                width={112}
                height={112}
                unoptimized
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : null}

            {/* Graceful Fallback Illustrated Avatar */}
            {imgError && (
              <div
                className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#ebe4d5] to-[#d6cbaf] select-none text-[#555f44]"
                aria-label="Profile avatar placeholder"
              >
                <div className="w-12 h-12 rounded-full bg-[#6f785b]/20 flex items-center justify-center border border-[#6f785b]/40">
                  <User className="w-7 h-7 text-[#555f44]" />
                </div>
                <span className="mt-1 font-mono text-[10px] uppercase font-bold tracking-wider text-[#6f785b]">
                  SH.DEV
                </span>
              </div>
            )}
          </div>

          {/* Retro Status Badge on Avatar */}
          <span
            className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-[#e07a38] text-white text-[10px] font-mono font-bold border border-[#2c3224] shadow-[1px_1px_0px_#2c3224]"
            title="Current Status: Active & Building"
          >
            ACTIVE
          </span>
        </div>

        {/* Name, Role & Professional Intro */}
        <div className="text-center sm:text-left space-y-1 flex-1">
          <div className="text-xs sm:text-sm font-mono text-[#6f785b] tracking-wide">
            hi! i&apos;m
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#e07a38] tracking-tight">
            Sahithya Hegde
          </h2>
          <div className="text-xs font-bold tracking-widest uppercase text-[#555f44]">
            Full-Stack Developer
          </div>
        </div>
      </div>

      {/* Concise Professional Bio */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-[#f4efe4] border border-[#dcd3bf] space-y-2">
        <p className="text-xs sm:text-sm leading-relaxed text-[#3c4432]">
          Currently pursuing a Bachelor of Engineering in Computer Engineering at Bharati Vidyapeeth College of Engineering. I enjoy building full-stack applications, exploring modern web technologies, participating in hackathons, and continuously improving my development skills through hands-on projects.
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#6f785b] font-semibold flex items-center gap-1.5">
          <span>What I&apos;m Passionate About</span>
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-[#3c4432]">
          I&apos;m particularly passionate about full-stack web development, modern UI/UX design, and creating platforms that make a difference. I love the challenge of taking complex problems and breaking them down into elegant, user-friendly solutions.
        </p>
      </div>

      {/* Functional Action Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#ded5c2]">
        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("resume")}
            className="w-full sm:w-auto px-4 py-2 bg-[#6f785b] hover:bg-[#5f684c] active:bg-[#525a42] text-white rounded-lg border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] transition-all hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6f785b]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="w-full sm:w-auto px-4 py-2 bg-[#ebe3d3] hover:bg-[#dfd5c2] active:bg-[#d6cbaf] text-[#2c3224] rounded-lg border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] transition-all hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2c3224]"
          >
            <Mail className="w-3.5 h-3.5 text-[#e07a38]" />
            <span>Get in Touch</span>
          </button>
        </div>

        {/* Close Button / Shortcut */}
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-mono text-[#6f785b] hover:text-[#2c3224] underline underline-offset-4 cursor-pointer py-1"
        >
          Close window [Esc]
        </button>
      </div>
    </div>
  );
}
