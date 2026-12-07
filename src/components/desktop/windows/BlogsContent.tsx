"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  ExternalLink,
  Calendar,
  Clock,
  Image as ImageIcon,
  Trophy,
  Award,
  Mail,
} from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import type { WindowId } from "@/types/desktop";

interface BlogsContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

function getCategoryStyle(category: string) {
  switch (category.toLowerCase()) {
    case "achievement":
      return "bg-[#fff8eb] border-[#e5b932] text-[#785b12]";
    case "competition":
      return "bg-[#5d93ce]/15 border-[#5d93ce]/40 text-[#2d5785]";
    default:
      return "bg-[#6f785b]/15 border-[#6f785b]/40 text-[#4b523e]";
  }
}

export function BlogsContent({ onNavigate, onClose }: BlogsContentProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <BookOpen className="w-5 h-5 text-[#6f785b]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Blogs &amp; Articles
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Achievements, competitions, and developer highlights.
            </p>
          </div>
        </div>

        <span className="self-start sm:self-auto font-mono text-[11px] px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
          {BLOG_POSTS.length} {BLOG_POSTS.length === 1 ? "Post" : "Posts"}
        </span>
      </div>

      {/* Scrollable Blog Cards List */}
      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2 space-y-4"
        tabIndex={0}
        aria-label="Blog posts"
      >
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="p-4 sm:p-5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] space-y-3.5"
          >
            {/* Card Header: Category, Date, Title & Rank */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${getCategoryStyle(
                      post.category
                    )}`}
                  >
                    {post.category.toLowerCase() === "competition" ? (
                      <Trophy className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Award className="w-3 h-3 text-[#e07a38]" aria-hidden="true" />
                    )}
                    <span>{post.category}</span>
                  </span>

                  {post.achievementRank && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#f6d258]/35 border border-[#e5b932] text-[#785b12]">
                      <span>{post.achievementRank}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#6f785b] font-semibold bg-[#ede7d8] border border-[#2c3224]/20 px-2.5 py-0.5 rounded-md">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>{post.date}</span>
                  </span>

                  {post.readingTimeMin && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6f785b]">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{post.readingTimeMin} min read</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base sm:text-lg font-bold text-[#2c3224] leading-snug">
                  {post.title}
                </h3>

                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-2.5 py-1.5 rounded-md bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] text-[11px] font-mono font-semibold flex items-center gap-1.5 transition-colors"
                    aria-label={`Read ${post.title}`}
                  >
                    <span>Read</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Image or Retro Placeholder */}
            {post.image &&
              (post.image.src && !failedImages[post.id] ? (
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border-2 border-[#2c3224] bg-[#f4efe4] shadow-[2px_2px_0px_rgba(44,50,36,0.2)]">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    unoptimized
                    className="object-contain"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                    }
                  />
                </div>
              ) : (
                <div
                  className="rounded-lg border-2 border-dashed border-[#6f785b]/50 bg-[#f4efe4] px-4 py-5 flex flex-col sm:flex-row items-center gap-3.5 text-center sm:text-left"
                  role="img"
                  aria-label={post.image.alt}
                >
                  <div className="w-11 h-11 rounded-lg bg-[#ede7d8] border-2 border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center shrink-0">
                    <ImageIcon className="w-5 h-5 text-[#6f785b]" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-mono font-bold text-[#2c3224]">
                      {post.image.placeholderTitle}
                    </p>
                    {post.image.placeholderHint && (
                      <p className="text-[11px] font-mono text-[#6f785b]">
                        {post.image.placeholderHint}
                      </p>
                    )}
                  </div>
                </div>
              ))}

            {/* Post Content */}
            <div className="space-y-2 text-xs sm:text-[13px] text-[#3c4432] leading-relaxed">
              {post.summary.split("\n\n").map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div
                className="flex flex-wrap gap-1.5 pt-1 border-t border-[#e7dfd0]"
                aria-label={`Tags for ${post.title}`}
              >
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/25 text-[#363e2d]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Footer Navigation */}
      <div className="pt-3 border-t border-[#ded5c2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("profile")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#6f785b] hover:bg-[#5f684c] text-white border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#f6d258]" />
            <span>Profile</span>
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
