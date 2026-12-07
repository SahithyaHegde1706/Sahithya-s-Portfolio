"use client";

import React from "react";
import {
  Code2,
  Layers,
  Server,
  Database,
  Cloud,
  Globe,
  Wrench,
  Mail,
} from "lucide-react";
import { SKILLS_DATA } from "@/data/skills";
import type { WindowId } from "@/types/desktop";

interface SkillsContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Server: <Server className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Cloud: <Cloud className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Wrench: <Wrench className="w-4 h-4" />,
};

export function SkillsContent({ onNavigate, onClose }: SkillsContentProps) {
  const totalSkills = SKILLS_DATA.reduce((acc, cat) => acc + cat.skills.length, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <Code2 className="w-5 h-5 text-[#e07a38]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Technologies I Work With
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Frontend, backend, databases, tools, and platforms.
            </p>
          </div>
        </div>
        <span className="self-start sm:self-auto font-mono text-[11px] px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
          {totalSkills} Skills - {SKILLS_DATA.length} Categories
        </span>
      </div>

      {/* Skill Category Grid */}
      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-3"
        tabIndex={0}
        aria-label="Skills by category"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SKILLS_DATA.map((cat) => (
            <div
              key={cat.category}
              className="p-3.5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-2.5"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2">
                <div
                  className="p-1.5 rounded-md border border-[#2c3224]/40"
                  style={{ backgroundColor: `${cat.color}22` }}
                >
                  <span style={{ color: cat.color }}>
                    {ICON_MAP[cat.icon] ?? <Code2 className="w-4 h-4" />}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#2c3224] font-mono uppercase tracking-wide">
                  {cat.category}
                </span>
              </div>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/20 text-[#3d4533] leading-relaxed"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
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
            <Code2 className="w-3.5 h-3.5 text-[#f6d258]" />
            <span>View Projects</span>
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
