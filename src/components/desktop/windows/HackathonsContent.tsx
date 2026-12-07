"use client";

import React from "react";
import {
  Trophy,
  Award,
  Calendar,
  Users,
  Mail,
  FolderGit2,
} from "lucide-react";
import { HACKATHONS_DATA } from "@/data/hackathons";
import type { WindowId } from "@/types/desktop";

interface HackathonsContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function HackathonsContent({ onNavigate, onClose }: HackathonsContentProps) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <Trophy className="w-5 h-5 text-[#e07a38]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Hackathons & Participation
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Technical events, hackathons, certificates, and achievements.
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-6"
        tabIndex={0}
        aria-label="Hackathons and participation"
      >
        {/* Hackathons */}
        <section aria-labelledby="hack-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <Trophy className="w-4 h-4 text-[#e07a38]" />
            <h3 id="hack-heading">Hackathons</h3>
          </div>

          <div className="space-y-3">
            {HACKATHONS_DATA.hackathons.map((hack, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-bold text-[#2c3224]">{hack.name}</h4>
                    {hack.event && (
                      <p className="text-xs text-[#e07a38] font-semibold">{hack.event}</p>
                    )}
                    {hack.organizer && (
                      <p className="text-[11px] font-mono text-[#6f785b]">{hack.organizer}</p>
                    )}
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                    {hack.date && (
                      <span className="flex items-center gap-1 text-[11px] font-mono text-[#6f785b] font-semibold">
                        <Calendar className="w-3 h-3" />
                        {hack.date}
                      </span>
                    )}
                    {hack.result && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f6d258]/30 border border-[#e5b932] text-[#785b12] font-semibold">
                        {hack.result}
                      </span>
                    )}
                  </div>
                </div>

                {hack.description && (
                  <p className="text-xs text-[#444c37] leading-relaxed">{hack.description}</p>
                )}

                {hack.technologies && hack.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {hack.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/20 text-[#363e2d]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {hack.isPendingConfirmation && (
                  <div className="pt-1 text-[10px] font-mono text-[#8a7238] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e07a38]" />
                    <span>Update with your actual hackathon details in src/data/hackathons.ts</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Certificates & Achievements */}
        <section aria-labelledby="cert-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
            <Award className="w-4 h-4 text-[#5d93ce]" />
            <h3 id="cert-heading">Certificates & Achievements</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HACKATHONS_DATA.certificates.map((cert, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-[#2c3224]">{cert.title}</h4>
                    <p className="text-[11px] text-[#e07a38] font-semibold">{cert.issuer}</p>
                  </div>
                  <Award className="w-4 h-4 text-[#5d93ce] shrink-0 mt-0.5" />
                </div>
                {cert.date && (
                  <p className="text-[11px] font-mono text-[#6f785b]">{cert.date}</p>
                )}
                {cert.credentialId && (
                  <p className="text-[10px] font-mono text-[#6f785b] truncate">
                    ID: {cert.credentialId}
                  </p>
                )}
                {cert.isPendingConfirmation && (
                  <div className="pt-0.5 text-[10px] font-mono text-[#8a7238] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e07a38]" />
                    <span>Update in src/data/hackathons.ts</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Other Participation */}
        {HACKATHONS_DATA.otherParticipation.length > 0 && (
          <section aria-labelledby="other-heading" className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#2c3224] uppercase tracking-wider">
              <Users className="w-4 h-4 text-[#6f785b]" />
              <h3 id="other-heading">Events & Participation</h3>
            </div>

            <div className="p-3.5 rounded-xl bg-[#f4efe4] border border-[#dcd3bf] space-y-1.5">
              <ul className="space-y-2">
                {HACKATHONS_DATA.otherParticipation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#444c37] leading-relaxed">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#6f785b] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Add More Placeholder */}
        <div className="p-3.5 rounded-xl bg-[#fff8eb] border-2 border-[#e5b932] shadow-[2px_2px_0px_rgba(229,185,50,0.3)] space-y-1.5">
          <div className="text-xs font-mono font-bold text-[#785b12] uppercase tracking-wider">
            ?? Add More Achievements
          </div>
          <p className="text-xs text-[#68531e] leading-relaxed">
            Update{" "}
            <code className="bg-[#f6ebd1] px-1 py-0.5 rounded text-[#2c3224] font-bold">
              src/data/hackathons.ts
            </code>{" "}
            to add real hackathon results, certificates, and participation records.
          </p>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="pt-3 border-t border-[#ded5c2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#f6d258]" />
            <span>Projects</span>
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
