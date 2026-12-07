"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DesktopIcon } from "@/components/desktop/DesktopIcon";
import { Dock } from "@/components/desktop/Dock";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import type { WindowId } from "@/types/desktop";

export default function Home() {
  const [activeWindow, setActiveWindow] = useState<WindowId>(null);

  const handleOpenWindow = (id: NonNullable<WindowId>) => {
    setActiveWindow(id);
  };

  const handleCloseWindow = () => {
    setActiveWindow(null);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between retro-grid-bg text-[#2c3224] overflow-x-hidden">
      {/* Top Retro System Status Bar */}
      <header className="w-full min-w-0 overflow-hidden px-4 sm:px-6 py-2 flex items-center justify-between gap-4 text-xs font-mono text-[#6f785b] border-b border-[#6f785b]/20 select-none">
        <div className="flex min-w-0 items-center gap-2 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#6f785b]/70" />
          <span className="font-semibold tracking-wider">SAHITHYA_OS</span>
          <span className="hidden sm:inline text-[#6f785b]/60">v1.0.4</span>
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-4 text-[#6f785b]/80">
          <span className="hidden whitespace-nowrap text-right text-[clamp(0.5rem,1vw,0.75rem)] leading-tight lg:block">
            Hi, I&apos;m Sahithya Hegde — Full-Stack Developer
          </span>
          <span className="shrink-0">READY</span>
        </div>
      </header>

      {/* Main Desktop Workspace Area */}
      <main className="relative flex min-h-0 flex-1 flex-col items-center px-3 sm:px-6 md:px-10 py-3 sm:py-5">
        <div className="desktop-stage w-full max-w-6xl mx-auto">
          {/* Central focal point */}
          <section aria-label="Portfolio title" className="desktop-title select-none text-center">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="desktop-title-heading font-light text-[#6d7658] uppercase leading-none"
            >
              PORTFOLIO
            </motion.h1>
          </section>

          {/* Asymmetrical desktop icon field */}
          <div className="desktop-icon-field" aria-label="Portfolio folders">
            <div className="desktop-icon-slot desktop-icon-profile">
              <DesktopIcon id="profile" label="Profile" isActive={activeWindow === "profile"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-projects">
              <DesktopIcon id="projects" label="Projects" isActive={activeWindow === "projects"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-skills">
              <DesktopIcon id="skills" label="Skills" isActive={activeWindow === "skills"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-education">
              <DesktopIcon id="education" label="Education & Experience" isActive={activeWindow === "education"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-hackathons">
              <DesktopIcon id="hackathons" label="Hackathons & Participation" isActive={activeWindow === "hackathons"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-blogs">
              <DesktopIcon id="blogs" label="Blogs" isActive={activeWindow === "blogs"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-contact">
              <DesktopIcon id="contact" label="Contact" isActive={activeWindow === "contact"} onClick={handleOpenWindow} />
            </div>
            <div className="desktop-icon-slot desktop-icon-resume">
              <DesktopIcon id="resume" label="Resume" isActive={activeWindow === "resume"} onClick={handleOpenWindow} />
            </div>
          </div>
        </div>
      </main>

      {/* Muted Olive-Green Dock */}
      <Dock />

      {/* Retro Popup Window */}
      <RetroWindow
        activeWindow={activeWindow}
        onClose={handleCloseWindow}
        onNavigate={handleOpenWindow}
      />
    </div>
  );
}
