"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Image as ImageIcon, ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/types/projects";

export function GithubIcon({ className = "w-3 h-3" }: { className?: string }) {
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

interface ProjectImageBoxProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  aspectClass?: string;
}

export function ProjectImageBox({
  src,
  alt,
  placeholderLabel,
  aspectClass = "aspect-video",
}: ProjectImageBoxProps) {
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
          className="object-cover"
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
          <span className="text-[11px] font-mono font-semibold text-[#555f44] leading-snug">
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  );
}

interface ProjectActionLinksProps {
  name: string;
  liveUrl?: string;
  githubUrl?: string;
  variant?: "card" | "detail";
}

export function ProjectActionLinks({
  name,
  liveUrl,
  githubUrl,
  variant = "card",
}: ProjectActionLinksProps) {
  const websiteHref = liveUrl?.trim() || "";
  const githubHref = githubUrl?.trim() || "";
  const isDetail = variant === "detail";

  const websiteClass = isDetail
    ? "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
    : "flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#6f785b]";

  const githubClass = isDetail
    ? "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
    : "flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#6f785b]";

  const iconSize = isDetail ? "w-3.5 h-3.5" : "w-3 h-3";

  return (
    <>
      {websiteHref ? (
        <a
          href={websiteHref}
          target="_blank"
          rel="noopener noreferrer"
          className={websiteClass}
          aria-label={`Visit ${name} website`}
        >
          <span>Website</span>
          <ExternalLink className={iconSize} aria-hidden="true" />
        </a>
      ) : (
        <span
          className={`${websiteClass} opacity-50 pointer-events-none select-none`}
          aria-disabled="true"
        >
          <span>Website unavailable</span>
          <ExternalLink className={iconSize} aria-hidden="true" />
        </span>
      )}

      {githubHref ? (
        <a
          href={githubHref}
          target="_blank"
          rel="noopener noreferrer"
          className={githubClass}
          aria-label={`View ${name} on GitHub`}
        >
          <GithubIcon className={iconSize} />
          <span>GitHub</span>
          <ExternalLink className={iconSize} aria-hidden="true" />
        </a>
      ) : (
        <span
          className={`${githubClass} opacity-50 pointer-events-none select-none`}
          aria-disabled="true"
        >
          <GithubIcon className={iconSize} />
          <span>GitHub unavailable</span>
        </span>
      )}
    </>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (id: string) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { id, name, description, imagePath, githubUrl, liveUrl } = project;

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="h-full flex flex-col rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] hover:shadow-[4px_4px_0px_rgba(44,50,36,0.42)] overflow-hidden transition-shadow"
      aria-labelledby={`project-title-${id}`}
    >
      {/* Top 16:9 Image / Placeholder */}
      <button
        type="button"
        onClick={() => onSelect(id)}
        aria-label={`Open details for ${name}`}
        className="w-full border-b-2 border-[#2c3224] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6f785b]"
      >
        <ProjectImageBox
          src={imagePath}
          alt={`${name} preview`}
          placeholderLabel={`${name} Preview`}
          aspectClass="aspect-video"
        />
      </button>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4 gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect(id)}
            className="text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6f785b] rounded"
          >
            <h3
              id={`project-title-${id}`}
              className="text-base font-bold text-[#2c3224] group-hover:text-[#e07a38] transition-colors tracking-tight leading-snug"
            >
              {name}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onSelect(id)}
            aria-label={`View details for ${name}`}
            className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#ebe4d5] hover:bg-[#dfd5c2] border border-[#2c3224]/40 text-[10px] font-mono font-semibold text-[#2c3224] transition-colors cursor-pointer"
          >
            <span>Details</span>
            <ArrowRight className="w-2.5 h-2.5" aria-hidden="true" />
          </button>
        </div>

        {/* Exact Card Description */}
        <p className="text-xs leading-relaxed text-[#444c37] flex-1">
          {description}
        </p>

        {/* Card Footer: Website & GitHub Buttons */}
        <div className="pt-3 mt-auto border-t border-[#e2dbcd] flex items-center justify-between gap-2 text-xs font-mono">
          <ProjectActionLinks
            name={name}
            liveUrl={liveUrl}
            githubUrl={githubUrl}
            variant="card"
          />
        </div>
      </div>
    </motion.article>
  );
}
