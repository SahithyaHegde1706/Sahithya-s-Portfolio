"use client";

import React from "react";
import { GraduationCap, Briefcase, FolderGit2, Mail } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import type { WindowId } from "@/types/desktop";

interface EducationContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function EducationContent({ onNavigate, onClose }: EducationContentProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <GraduationCap className="w-5 h-5 text-[#5d93ce]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">Experience</h2>
            <p className="text-xs text-[#6f785b] font-medium">Internships & Education</p>
          </div>
        </div>
      </div>

      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-6"
        tabIndex={0}
        aria-label="Experience and education details"
      >
        <section aria-labelledby="exp-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <Briefcase className="w-4 h-4 text-[#6f785b]" />
            <h3 id="exp-heading">Experience</h3>
          </div>

          <div className="space-y-3">
            {RESUME_DATA.experience.map((exp) => (
              <div
                key={exp.role}
                className="p-3.5 sm:p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-[#2c3224]">{exp.role}</h4>
                  <span className="text-[11px] font-mono text-[#6f785b] shrink-0 font-semibold">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-[#e07a38] font-semibold">{exp.description}</p>
                <p className="text-xs text-[#6f785b] font-mono">{exp.type}</p>
                <p className="text-xs text-[#444c37] leading-relaxed">{exp.details}</p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/20 text-[#3d4533] leading-relaxed"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="edu-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-[#5d93ce]" />
            <h3 id="edu-heading">Education</h3>
          </div>

          <div className="space-y-3">
            {RESUME_DATA.education.map((edu) => (
              <div
                key={edu.degree}
                className="p-3.5 sm:p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-1.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-[#2c3224]">{edu.degree}</h4>
                  <span className="text-[11px] font-mono text-[#6f785b] shrink-0 font-semibold">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-[#555f44] font-medium">{edu.description}</p>
                <p className="text-xs text-[#6f785b] font-mono">{edu.type}</p>
                {edu.cgpa && <p className="text-xs text-[#444c37] leading-relaxed">CGPA: {edu.cgpa}</p>}
                <p className="text-xs text-[#444c37] leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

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
