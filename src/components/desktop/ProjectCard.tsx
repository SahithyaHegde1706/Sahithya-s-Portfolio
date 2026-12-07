"use client";

import React from "react";
import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/types/projects";

function GithubIcon({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { name, tagline, description, technologies, githubUrl, liveUrl, badge } = project;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="flex flex-col justify-between p-4 sm:p-5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2.5px_2.5px_0px_rgba(44,50,36,0.35)] hover:shadow-[4px_4px_0px_rgba(44,50,36,0.45)] transition-shadow"
      aria-labelledby={`project-title-${project.id}`}
    >
      <div className="space-y-3">
        {/* Card Header: Icon + Titles + Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div
              className="p-1.5 rounded-lg bg-[#ede7d8] border border-[#2c3224]/40 shadow-[1px_1px_0px_rgba(44,50,36,0.25)] shrink-0"
              aria-hidden="true"
            >
              <FolderGit2 className="w-4 h-4 text-[#e07a38]" />
            </div>
            <div>
              <h3
                id={`project-title-${project.id}`}
                className="text-base font-bold text-[#2c3224] tracking-tight leading-snug"
              >
                {name}
              </h3>
              <p className="text-xs font-semibold text-[#e07a38] tracking-wide">
                {tagline}
              </p>
            </div>
          </div>

          {badge && (
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#e8e2d2] border border-[#2c3224]/30 text-[#555f44] shrink-0">
              {badge}
            </span>
          )}
        </div>

        {/* Project Description */}
        <p className="text-xs leading-relaxed text-[#444c37]">
          {description}
        </p>

        {/* Technology Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1" aria-label="Technologies used">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ebe4d5] border border-[#2c3224]/20 text-[#363e2d] select-none"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Links or URL Status Indicators */}
      <div className="pt-3.5 mt-3.5 border-t border-[#e2dbcd] flex items-center justify-between text-xs font-mono">
        {/* GitHub / Source Link */}
        <div>
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border border-[#2c3224] text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#6f785b]"
              aria-label={`View ${name} source on GitHub`}
            >
              <GithubIcon className="w-3 h-3" />
              <span>Source</span>
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[11px] text-[#869176]"
              title="Repository link will be linked when provided"
            >
              <GithubIcon className="w-3 h-3 opacity-60" />
              <span>Repo pending</span>
            </span>
          )}
        </div>

        {/* Live Demo Link */}
        <div>
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#6f785b]"
              aria-label={`View live demo of ${name}`}
            >
              <span>Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1 text-[11px] text-[#869176]"
              title="Deployment link will be linked when provided"
            >
              <Sparkles className="w-3 h-3 text-[#e07a38]/70" />
              <span>Demo pending</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
