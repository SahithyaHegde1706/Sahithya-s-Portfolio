"use client";

import React, { useState } from "react";
import { FolderGit2, User, Mail, Filter } from "lucide-react";
import { ProjectCard } from "../ProjectCard";
import { PROJECTS } from "@/data/projects";
import type { WindowId } from "@/types/desktop";

interface WorksContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function WorksContent({ onNavigate, onClose }: WorksContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "AI", "Full-Stack", "Real-Time", "Cloud / DevOps", "Productivity"];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.badge?.includes(selectedCategory));

  return (
    <div className="space-y-5">
      {/* Works Window Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <FolderGit2 className="w-5 h-5 text-[#e07a38]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Featured Projects
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Curated selection of full-stack systems, developer tools, and web applications.
            </p>
          </div>
        </div>

        {/* Project Count Badge */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
            {PROJECTS.length} Projects Total
          </span>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" aria-label="Filter projects">
        <Filter className="w-3.5 h-3.5 text-[#6f785b] shrink-0" />
        <span className="text-[11px] font-mono uppercase text-[#6f785b] shrink-0">Filter:</span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-mono px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#6f785b] text-white border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224]"
                    : "bg-[#ede7d8] text-[#3f4735] border-[#2c3224]/30 hover:bg-[#e4ddcc]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Project Cards Grid */}
      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-4 py-0.5"
        tabIndex={0}
        aria-label="Projects list"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="pt-3 border-t border-[#ded5c2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("profile")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#ebe3d3] hover:bg-[#ded4c0] text-[#2c3224] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-[#6f785b]" />
            <span>View Profile</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-[#f6d258]" />
            <span>Contact Sahithya</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-xs font-mono text-[#6f785b] hover:text-[#2c3224] underline underline-offset-4 cursor-pointer py-1"
        >
          Close [Esc]
        </button>
      </div>
    </div>
  );
}
