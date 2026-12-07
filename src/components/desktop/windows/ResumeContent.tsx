"use client";

import React, { useState, useEffect } from "react";
import {
  Download,
  Printer,
  FileText,
  Briefcase,
  GraduationCap,
  Code2,
  FolderGit2,
  AlertCircle,
  X,
  Mail,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { SKILLS_DATA } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import type { WindowId } from "@/types/desktop";

interface ResumeContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function ResumeContent({ onNavigate, onClose }: ResumeContentProps) {
  const [hasPdf, setHasPdf] = useState<boolean | null>(null);
  const [showPdfHelp, setShowPdfHelp] = useState(false);

  // Check if /resume.pdf exists in the public directory
  useEffect(() => {
    fetch("/resume.pdf", { method: "HEAD" })
      .then((res) => {
        setHasPdf(res.ok);
      })
      .catch(() => {
        setHasPdf(false);
      });
  }, []);

  const handleDownload = () => {
    if (hasPdf) {
      const link = document.createElement("a");
      link.href = "/resume.pdf";
      link.download = "Sahithya_Hegde_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setShowPdfHelp(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Resume Window Top Bar / Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2] no-print">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <FileText className="w-5 h-5 text-[#e07a38]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Curriculum Vitae
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Professional credentials, technical skills, and academic profile.
            </p>
          </div>
        </div>

        {/* Action Buttons: Download PDF & Print */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleDownload}
            className="px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] text-xs font-semibold flex items-center gap-1.5 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6f785b]"
            aria-label="Download resume PDF"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-3 py-1.5 rounded-lg bg-[#ede7d8] hover:bg-[#e0d6c2] text-[#2c3224] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] text-xs font-semibold flex items-center gap-1.5 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2c3224]"
            aria-label="Print resume"
          >
            <Printer className="w-3.5 h-3.5 text-[#6f785b]" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* PDF Helper Notification Banner (if /resume.pdf is pending) */}
      {showPdfHelp && (
        <div className="p-3.5 rounded-xl bg-[#fff8eb] border-2 border-[#e5b932] shadow-[2px_2px_0px_rgba(44,50,36,0.2)] flex items-start justify-between gap-3 text-xs font-mono text-[#785b12] no-print">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#e07a38] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">PDF Resume Pending:</span>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#68531e]">
                To activate direct downloads, place your compiled PDF in the project&apos;s public directory at:{" "}
                <code className="bg-[#f6ebd1] px-1.5 py-0.5 rounded text-[#2c3224] font-bold">
                  public/resume.pdf
                </code>
                . Once placed, this button will immediately download it.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowPdfHelp(false)}
            className="text-[#785b12] hover:text-[#2c3224] p-1"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Printable & Scrollable Resume Canvas */}
      <div
        id="printable-resume"
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-6"
        tabIndex={0}
        aria-label="Resume content document"
      >
        {/* Document Header (For print and screen) */}
        <div className="pb-4 border-b border-[#ded5c2] space-y-1">
          <h1 className="text-2xl font-bold text-[#2c3224] tracking-tight">
            {RESUME_DATA.name}
          </h1>
          <p className="text-xs font-mono font-bold tracking-wider text-[#e07a38] uppercase">
            {RESUME_DATA.title}
          </p>
          <p className="text-xs text-[#555f44] pt-1 leading-relaxed">
            {RESUME_DATA.summary}
          </p>
        </div>

        {/* Section 1: Technical Skills */}
        <section aria-labelledby="skills-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <Code2 className="w-4 h-4 text-[#e07a38]" />
            <h2 id="skills-heading">Technical Skills</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SKILLS_DATA.map((group) => (
              <div
                key={group.category}
                className="p-3 rounded-xl bg-[#faf7f0] border border-[#2c3224]/30 shadow-[1.5px_1.5px_0px_rgba(44,50,36,0.2)] space-y-1.5"
              >
                <div className="text-xs font-bold text-[#2c3224] font-mono">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/20 text-[#3d4533]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Experience & Internships */}
        <section aria-labelledby="experience-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <Briefcase className="w-4 h-4 text-[#6f785b]" />
            <h2 id="experience-heading">Experience</h2>
          </div>

          <div className="space-y-3">
            {RESUME_DATA.experience.map((exp, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-bold text-[#2c3224]">{exp.role}</h3>
                    <p className="text-xs text-[#e07a38] font-semibold">{exp.description}</p>
                  </div>
                  <span className="text-[11px] font-mono text-[#6f785b] shrink-0 font-semibold">
                    {exp.period}
                  </span>
                </div>

                <p className="text-xs text-[#6f785b] font-mono">{exp.type}</p>
                <p className="text-xs text-[#444c37] leading-relaxed">{exp.details}</p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/20 text-[#3d4533]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Education */}
        <section aria-labelledby="education-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-[#5d93ce]" />
            <h2 id="education-heading">Education</h2>
          </div>

          <div className="space-y-3">
            {RESUME_DATA.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-1.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-bold text-[#2c3224]">{edu.degree}</h3>
                    <p className="text-xs text-[#555f44] font-medium">{edu.description}</p>
                  </div>
                  <span className="text-[11px] font-mono text-[#6f785b] shrink-0 font-semibold">
                    {edu.period}
                  </span>
                </div>

                <p className="text-xs text-[#6f785b] font-mono">
                  {edu.type}
                </p>

                {edu.cgpa && <p className="text-xs text-[#444c37] leading-relaxed">CGPA: {edu.cgpa}</p>}
                <p className="text-xs text-[#444c37] leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Key Projects (Reused from @/data/projects) */}
        <section aria-labelledby="projects-heading" className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
              <FolderGit2 className="w-4 h-4 text-[#e07a38]" />
              <h2 id="projects-heading">Selected Engineering Projects</h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="text-xs font-mono text-[#e07a38] hover:text-[#c46123] font-bold underline underline-offset-2 cursor-pointer no-print"
            >
              View all 8 in Projects →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROJECTS.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="p-3 rounded-xl bg-[#faf7f0] border border-[#2c3224]/30 shadow-[1.5px_1.5px_0px_rgba(44,50,36,0.2)] space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2c3224]">{p.name}</span>
                  <span className="text-[10px] font-mono text-[#e07a38] font-semibold">{p.badge}</span>
                </div>
                <p className="text-[11px] text-[#444c37] leading-relaxed line-clamp-2">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {p.technologies.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#ede7d8] text-[#363e2d]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer Navigation Bar */}
      <div className="pt-3 border-t border-[#ded5c2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono no-print">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#f6d258]" />
            <span>Explore Projects</span>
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
