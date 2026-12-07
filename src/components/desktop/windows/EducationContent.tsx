"use client";

import React from "react";
import {
  GraduationCap,
  Briefcase,
  Calendar,
  Building2,
  Award,
  FolderGit2,
  Mail,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import type { WindowId } from "@/types/desktop";

interface EducationContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function EducationContent({ onNavigate, onClose }: EducationContentProps) {
  return (
    <div className="space-y-5">
      {/* Window Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <GraduationCap className="w-5 h-5 text-[#5d93ce]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Education &amp; Experience
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Internships &amp; Academic Timeline
            </p>
          </div>
        </div>

        <span className="self-start sm:self-auto font-mono text-[11px] px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
          {RESUME_DATA.experience.length} Internships · {RESUME_DATA.education.length} Degree
        </span>
      </div>

      {/* Scrollable Vertical Timeline */}
      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 py-1"
        tabIndex={0}
        aria-label="Experience and education timeline"
      >
        <ol className="relative pl-9 sm:pl-11 space-y-5 list-none m-0">
          {/* Vertical Timeline Rail */}
          <div
            className="absolute left-[15px] sm:left-[17px] top-5 bottom-5 w-[2px] bg-[#6f785b]/40 pointer-events-none"
            aria-hidden="true"
          />

          {/* Experience Cards (Internships) */}
          {RESUME_DATA.experience.map((exp) => (
            <li key={`${exp.organization}-${exp.role}`} className="relative">
              {/* Timeline Node Icon */}
              <div
                className="absolute -left-9 sm:-left-11 top-4 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#6f785b] text-white border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] flex items-center justify-center"
                aria-hidden="true"
              >
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Experience Card */}
              <article className="p-4 sm:p-5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#2c3224] leading-snug">
                        {exp.role}
                      </h3>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#6f785b]/15 border border-[#6f785b]/40 text-[#4b523e]">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#e07a38]">
                      <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{exp.organization}</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#6f785b] font-semibold bg-[#ede7d8] border border-[#2c3224]/20 px-2.5 py-1 rounded-md self-start shrink-0">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>{exp.period}</span>
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] text-[#3c4432] leading-relaxed">
                  {exp.details}
                </p>

                {exp.technologies.length > 0 && (
                  <div
                    className="flex flex-wrap gap-1.5 pt-1 border-t border-[#e7dfd0]"
                    aria-label={`Technologies used at ${exp.organization}`}
                  >
                    {exp.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/25 text-[#3d4533] leading-relaxed"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}

          {/* Education Card */}
          {RESUME_DATA.education.map((edu) => (
            <li key={`${edu.institution}-${edu.title}`} className="relative">
              {/* Timeline Node Icon */}
              <div
                className="absolute -left-9 sm:-left-11 top-4 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#f6d258] text-[#2c3224] border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] flex items-center justify-center"
                aria-hidden="true"
              >
                <GraduationCap className="w-4 h-4" />
              </div>

              {/* Education Card */}
              <article className="p-4 sm:p-5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#2c3224] leading-snug">
                        {edu.title}
                      </h3>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#5d93ce]/15 border border-[#5d93ce]/40 text-[#2d5785]">
                        {edu.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4b523e]">
                      <Building2 className="w-3.5 h-3.5 text-[#5d93ce] shrink-0" aria-hidden="true" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#6f785b] font-semibold bg-[#ede7d8] border border-[#2c3224]/20 px-2.5 py-1 rounded-md self-start shrink-0">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                {/* Degree & Prominent CGPA Row */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-[#ede7d8] border border-[#2c3224]/25 text-[#2c3224]">
                    {edu.degree}
                  </span>

                  {edu.cgpa && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#fff8eb] border-2 border-[#e5b932] shadow-[1.5px_1.5px_0px_rgba(44,50,36,0.2)] text-xs font-mono font-bold text-[#785b12]">
                      <Award className="w-3.5 h-3.5 text-[#e07a38]" aria-hidden="true" />
                      <span>CGPA: {edu.cgpa}</span>
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-[13px] text-[#3c4432] leading-relaxed">
                  {edu.details}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>

      {/* Footer Navigation Bar */}
      <div className="pt-3 border-t border-[#ded5c2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("resume")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#f6d258]" />
            <span>Full Resume</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#ebe3d3] hover:bg-[#ded4c0] text-[#2c3224] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-[#e07a38]" />
            <span>Contact</span>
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
