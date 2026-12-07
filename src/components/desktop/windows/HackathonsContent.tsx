"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Trophy,
  Award,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Image as ImageIcon,
  ExternalLink,
  Mail,
  FolderGit2,
} from "lucide-react";
import { HACKATHONS_DATA } from "@/data/hackathons";
import type { HackathonEntry } from "@/data/hackathons";
import type { WindowId } from "@/types/desktop";

interface HackathonsContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

interface HackathonImageBoxProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  achievement?: string;
  aspectClass?: string;
  objectFitClass?: string;
}

function HackathonImageBox({
  src,
  alt,
  placeholderLabel,
  achievement,
  aspectClass = "aspect-video",
  objectFitClass = "object-contain bg-[#faf7f0]",
}: HackathonImageBoxProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <div
      className={`relative ${aspectClass} w-full bg-[#f4efe4] overflow-hidden flex items-center justify-center`}
    >
      {showImage && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={objectFitClass}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center bg-[linear-gradient(to_right,rgba(111,120,91,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(111,120,91,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"
          role="img"
          aria-label={alt}
        >
          <div className="w-10 h-10 rounded-lg bg-[#ede7d8] border-2 border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-[#6f785b]" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-mono font-semibold text-[#555f44] max-w-[14rem] leading-snug">
            {placeholderLabel}
          </span>
        </div>
      )}

      {achievement && (
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#f6d258] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] text-[10px] font-mono font-bold text-[#2c3224]">
          <Award className="w-3 h-3 text-[#2c3224]" aria-hidden="true" />
          <span>{achievement}</span>
        </span>
      )}
    </div>
  );
}

interface HackathonDetailViewProps {
  hackathon: HackathonEntry;
  onBack: () => void;
}

function HackathonDetailView({ hackathon, onBack }: HackathonDetailViewProps) {
  const detailImageSrc = hackathon.imagePath ?? hackathon.certificateUrl;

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
          <span>Back to Hackathons</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {hackathon.achievement && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#f6d258] border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] text-[11px] font-mono font-bold text-[#2c3224]">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{hackathon.achievement}</span>
            </span>
          )}

          {hackathon.date && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#6f785b] font-semibold bg-[#ede7d8] border border-[#2c3224]/25 px-2.5 py-1 rounded-md">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              <span>{hackathon.date}</span>
            </span>
          )}
        </div>
      </div>

      {/* Scrollable Detail Body */}
      <div
        className="max-h-[54vh] overflow-y-auto pr-1 sm:pr-2 space-y-5"
        tabIndex={0}
        aria-label={`${hackathon.title} details`}
      >
        {/* Title & Short Description */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-[#2c3224] tracking-tight">
            {hackathon.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#4c543f] font-medium leading-relaxed">
            {hackathon.shortDescription}
          </p>
        </div>

        {/* Certificate / Event Image Area */}
        <div className="rounded-xl overflow-hidden border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] bg-[#faf7f0]">
          <HackathonImageBox
            src={detailImageSrc}
            alt={`${hackathon.title} certificate`}
            placeholderLabel={
              hackathon.imagePlaceholderLabel ?? `${hackathon.title} Image Placeholder`
            }
            aspectClass="aspect-[16/9] max-h-72"
            objectFitClass="object-contain bg-[#faf7f0]"
          />

          {hackathon.certificateUrl && (
            <div className="px-3.5 py-2 border-t border-[#ded5c2] bg-[#f4efe4] flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-[#6f785b]">
                Certificate
              </span>
              <a
                href={hackathon.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#2c3224] hover:text-[#e07a38] underline underline-offset-2"
              >
                <span>View Certificate</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Structured Sections */}
        <div className="space-y-5">
          {hackathon.sections.map((section) => (
            <section
              key={section.heading}
              className="p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224]/85 shadow-[2px_2px_0px_rgba(44,50,36,0.22)] space-y-3"
            >
              <h3 className="text-sm sm:text-base font-bold text-[#2c3224] border-b border-[#e5dcc9] pb-1.5">
                {section.heading}
              </h3>

              {section.paragraphs && section.paragraphs.length > 0 && (
                <div className="space-y-2.5 text-xs sm:text-[13px] text-[#3c4432] leading-relaxed">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              {section.subsections && section.subsections.length > 0 && (
                <div className="space-y-3.5 pl-3.5 border-l-2 border-[#6f785b]/40">
                  {section.subsections.map((sub) => (
                    <div key={sub.heading} className="space-y-1.5">
                      <h4 className="text-xs sm:text-sm font-bold text-[#4b523e]">
                        {sub.heading}
                      </h4>
                      <div className="space-y-2 text-xs sm:text-[13px] text-[#3c4432] leading-relaxed">
                        {sub.paragraphs.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.renderTechnologies &&
                hackathon.technologies &&
                hackathon.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {hackathon.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#ede7d8] border border-[#2c3224]/25 text-[#363e2d] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3c4432] leading-relaxed list-none pl-0 m-0">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#6f785b] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.trailingParagraphs && section.trailingParagraphs.length > 0 && (
                <div className="space-y-2.5 text-xs sm:text-[13px] text-[#3c4432] leading-relaxed pt-1">
                  {section.trailingParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HackathonsContent({ onNavigate, onClose }: HackathonsContentProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const gridScrollRef = useRef<HTMLDivElement>(null);

  const selectedHackathon = selectedId
    ? HACKATHONS_DATA.hackathons.find((h) => h.id === selectedId) ?? null
    : null;

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  const handleBack = () => {
    setSelectedId(null);
    requestAnimationFrame(() => {
      gridScrollRef.current?.scrollTo({ top: 0 });
    });
  };

  return (
    <div className="space-y-5">
      {selectedHackathon ? (
        <HackathonDetailView hackathon={selectedHackathon} onBack={handleBack} />
      ) : (
        <>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
                <Trophy className="w-5 h-5 text-[#e07a38]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
                  Hackathons &amp; Participation
                </h2>
                <p className="text-xs text-[#6f785b] font-medium">
                  Competitions, team builds, certificates, and engineering milestones.
                </p>
              </div>
            </div>

            <span className="self-start sm:self-auto font-mono text-[11px] px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
              {HACKATHONS_DATA.hackathons.length} Events
            </span>
          </div>

          {/* Scrollable 6-Card Grid */}
          <div
            ref={gridScrollRef}
            className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 py-0.5"
            tabIndex={0}
            aria-label="Hackathons showcase"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {HACKATHONS_DATA.hackathons.map((hack) => (
                <article
                  key={hack.id}
                  className="flex flex-col rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_rgba(44,50,36,0.38)]"
                >
                  {/* 16:9 Image / Placeholder Area */}
                  <div className="border-b-2 border-[#2c3224]">
                    <HackathonImageBox
                      src={hack.imagePath}
                      alt={`${hack.title} certificate`}
                      placeholderLabel={
                        hack.imagePlaceholderLabel ?? `${hack.title} Placeholder`
                      }
                      achievement={hack.achievement}
                      aspectClass="aspect-video"
                      objectFitClass="object-contain bg-[#faf7f0]"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 p-3.5 sm:p-4 gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#2c3224] leading-snug">
                      {hack.title}
                    </h3>

                    {hack.date && (
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#6f785b] font-semibold">
                        <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{hack.date}</span>
                      </div>
                    )}

                    <p className="text-xs text-[#444c37] leading-relaxed line-clamp-3 flex-1">
                      {hack.shortDescription}
                    </p>

                    <div className="pt-2 border-t border-[#e7dfd0] mt-auto">
                      <button
                        type="button"
                        onClick={() => handleSelect(hack.id)}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] active:bg-[#525a42] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f785b]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </>
      )}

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
