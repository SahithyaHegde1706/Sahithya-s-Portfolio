"use client";

import React, { useState, useRef } from "react";
import {
  FolderGit2,
  User,
  Mail,
  Filter,
  ArrowLeft,
  ExternalLink,
  Code2,
} from "lucide-react";
import { ProjectCard, ProjectImageBox, GithubIcon } from "../ProjectCard";
import { PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types/projects";
import type { WindowId } from "@/types/desktop";

interface WorksContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

interface ProjectDetailViewProps {
  project: ProjectItem;
  onBack: () => void;
}

function ProjectDetailView({ project, onBack }: ProjectDetailViewProps) {
  return (
    <div className="space-y-5">
      {/* Top Bar with Back Button */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ded5c2]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ebe3d3] hover:bg-[#ded4c0] active:bg-[#d6cbaf] text-[#2c3224] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] text-xs font-mono font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </button>

        {project.badge && (
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-[#e8e2d2] border border-[#2c3224]/30 text-[#555f44]">
            {project.badge}
          </span>
        )}
      </div>

      {/* Scrollable Detail Content */}
      <div
        className="max-h-[54vh] overflow-y-auto pr-1 sm:pr-2 space-y-4"
        tabIndex={0}
        aria-label={`${project.name} details`}
      >
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#2c3224] tracking-tight">
            {project.name}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#e07a38]">
            {project.tagline}
          </p>
        </div>

        {/* 16:9 Image / Placeholder */}
        <div className="rounded-xl overflow-hidden border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] bg-[#faf7f0]">
          <ProjectImageBox
            src={project.imagePath}
            alt={`${project.name} preview`}
            placeholderLabel={`${project.name} Preview`}
            aspectClass="aspect-video max-h-72"
          />
        </div>

        {/* Overview / Card Description */}
        <section className="p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224]/85 shadow-[2px_2px_0px_rgba(44,50,36,0.22)] space-y-2">
          <h3 className="text-sm font-bold text-[#2c3224] border-b border-[#e5dcc9] pb-1">
            Overview
          </h3>
          <p className="text-xs sm:text-[13px] text-[#3c4432] leading-relaxed">
            {project.description}
          </p>
          {project.details && project.details !== project.description && (
            <p className="text-xs sm:text-[13px] text-[#4c543f] leading-relaxed">
              {project.details}
            </p>
          )}
        </section>

        {/* Technologies */}
        <section className="p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224]/85 shadow-[2px_2px_0px_rgba(44,50,36,0.22)] space-y-2.5">
          <h3 className="text-sm font-bold text-[#2c3224] border-b border-[#e5dcc9] pb-1 flex items-center gap-1.5">
            <Code2 className="w-4 h-4 text-[#6f785b]" aria-hidden="true" />
            <span>Technologies Used</span>
          </h3>
          <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#ede7d8] border border-[#2c3224]/25 text-[#363e2d] font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
              aria-label={`Visit ${project.name} website`}
            >
              <span>Website</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f2ecde] border border-[#d6ccb6] text-[#869176] select-none"
              title="Website link will be linked when provided"
              aria-disabled="true"
            >
              <span>Website pending</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
            </span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
              aria-label={`View ${project.name} on GitHub`}
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f2ecde] border border-[#d6ccb6] text-[#869176] select-none"
              title="Repository link will be linked when provided"
              aria-disabled="true"
            >
              <GithubIcon className="w-3.5 h-3.5 opacity-60" />
              <span>Repo pending</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function WorksContent({ onNavigate, onClose }: WorksContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const gridScrollRef = useRef<HTMLDivElement>(null);

  const categories = ["All", "AI", "Full-Stack", "Real-Time", "Cloud / DevOps", "Productivity"];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.badge?.includes(selectedCategory));

  const selectedProject = selectedId
    ? PROJECTS.find((p) => p.id === selectedId) ?? null
    : null;

  const handleBack = () => {
    setSelectedId(null);
    requestAnimationFrame(() => {
      gridScrollRef.current?.scrollTo({ top: 0 });
    });
  };

  return (
    <div className="space-y-5">
      {selectedProject ? (
        <ProjectDetailView project={selectedProject} onBack={handleBack} />
      ) : (
        <>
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
            ref={gridScrollRef}
            className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-4 py-0.5"
            tabIndex={0}
            aria-label="Projects list"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedId}
                />
              ))}
            </div>
          </div>
        </>
      )}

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
