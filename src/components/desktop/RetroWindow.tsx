"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FolderGit2, Mail, FileText, User, Code2, GraduationCap, Trophy, BookOpen } from "lucide-react";
import { ProfileContent } from "./windows/ProfileContent";
import { WorksContent } from "./windows/WorksContent";
import { ContactContent } from "./windows/ContactContent";
import { ResumeConfirmContent } from "./windows/ResumeConfirmContent";
import { SkillsContent } from "./windows/SkillsContent";
import { EducationContent } from "./windows/EducationContent";
import { HackathonsContent } from "./windows/HackathonsContent";
import { BlogsContent } from "./windows/BlogsContent";
import type { WindowId } from "@/types/desktop";

interface RetroWindowProps {
  activeWindow: WindowId;
  onClose: () => void;
  onNavigate?: (id: NonNullable<WindowId>) => void;
}

export function RetroWindow({ activeWindow, onClose, onNavigate = () => {} }: RetroWindowProps) {
  // Close window on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!activeWindow) return null;

  const isConfirmDialog = activeWindow === "resume";
  const isWide = activeWindow === "projects" || activeWindow === "skills" || activeWindow === "hackathons";
  const isMedium = activeWindow === "contact" || activeWindow === "education" || activeWindow === "blogs";

  const getWindowDetails = (id: NonNullable<WindowId>) => {
    switch (id) {
      case "profile":
        return {
          path: "C:\\SAHITHYA\\profile",
          title: "Profile & About",
          icon: <User className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Hi, I'm Sahithya — Full-Stack Developer.",
        };
      case "projects":
        return {
          path: "C:\\SAHITHYA\\projects",
          title: "Projects & Tools",
          icon: <FolderGit2 className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Featured Projects & Tech Stack.",
        };
      case "contact":
        return {
          path: "C:\\SAHITHYA\\contact",
          title: "Get in Touch",
          icon: <Mail className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Let's build something meaningful together.",
        };
      case "resume":
        return {
          path: "Download Resume",
          title: "Download Resume",
          icon: <FileText className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Would you like to download my resume?",
        };
      case "skills":
        return {
          path: "C:\\SAHITHYA\\skills",
          title: "Skills & Technologies",
          icon: <Code2 className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Full-stack technical proficiencies.",
        };
      case "education":
        return {
          path: "C:\\SAHITHYA\\education",
          title: "Education & Experience",
          icon: <GraduationCap className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Academic background and engineering practice.",
        };
      case "hackathons":
        return {
          path: "C:\\SAHITHYA\\hackathons",
          title: "Hackathons & Participation",
          icon: <Trophy className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Events, certificates, and achievements.",
        };
      case "blogs":
        return {
          path: "C:\\SAHITHYA\\blogs",
          title: "Blogs & Articles",
          icon: <BookOpen className="w-5 h-5 text-[#6f785b]" />,
          tagline: "Technical writing and developer perspectives.",
        };
    }
  };

  const details = getWindowDetails(activeWindow);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
        role={isConfirmDialog ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby="window-title"
        aria-describedby={isConfirmDialog ? "resume-confirm-message" : undefined}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 14 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full ${
            isConfirmDialog
              ? "max-w-md"
              : isWide
              ? "max-w-2xl md:max-w-3xl lg:max-w-4xl"
              : isMedium
              ? "max-w-xl sm:max-w-2xl md:max-w-3xl"
              : "max-w-xl sm:max-w-2xl"
          } bg-[#fbf8f0] rounded-xl overflow-hidden retro-border retro-shadow-lg`}
        >
          {/* Retro Title Bar */}
          <div className="retro-titlebar px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between border-b-2 border-[#2c3224] select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f6d258] inline-block border border-[#2c3224]" />
              <span
                id="window-title"
                className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-[#fbf8f0]"
              >
                {details.path}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close window"
              className="w-6 h-6 sm:w-6 sm:h-6 flex items-center justify-center rounded-sm bg-[#e05757] hover:bg-[#c94545] active:bg-[#b03a3a] text-white border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          {/* Window Body */}
          <div className="p-4 sm:p-6 md:p-7">
            {activeWindow === "profile" ? (
              <ProfileContent onNavigate={onNavigate} onClose={onClose} />
            ) : activeWindow === "projects" ? (
              <WorksContent onNavigate={onNavigate} onClose={onClose} />
            ) : activeWindow === "contact" ? (
              <ContactContent onNavigate={onNavigate} onClose={onClose} />
            ) : activeWindow === "resume" ? (
              <ResumeConfirmContent onClose={onClose} />
            ) : activeWindow === "skills" ? (
              <SkillsContent onNavigate={onNavigate} onClose={onClose} />
            ) : activeWindow === "education" ? (
              <EducationContent onNavigate={onNavigate} onClose={onClose} />
            ) : activeWindow === "hackathons" ? (
              <HackathonsContent onNavigate={onNavigate} onClose={onClose} />
            ) : activeWindow === "blogs" ? (
              <BlogsContent onNavigate={onNavigate} onClose={onClose} />
            ) : null}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

