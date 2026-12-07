"use client";

import React from "react";
import {
  BookOpen,
  ExternalLink,
  Clock,
  PenLine,
  Mail,
} from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import type { WindowId } from "@/types/desktop";

interface BlogsContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

export function BlogsContent({ onNavigate, onClose }: BlogsContentProps) {
  const hasPosts = BLOG_POSTS.length > 0;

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
              Blogs & Articles
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Technical writing, tutorials, and developer perspectives.
            </p>
          </div>
        </div>
        {hasPosts && (
          <span className="self-start sm:self-auto font-mono text-[11px] px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
            {BLOG_POSTS.length} {BLOG_POSTS.length === 1 ? "Article" : "Articles"}
          </span>
        )}
      </div>

      {/* Content */}
      <div
        className="max-h-[58vh] overflow-y-auto pr-1 sm:pr-2"
        tabIndex={0}
        aria-label="Blog posts"
      >
        {!hasPosts ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-12 px-4 space-y-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#ede7d8] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.3)] flex items-center justify-center">
              <PenLine className="w-7 h-7 text-[#6f785b]" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-[#2c3224]">No posts yet</h3>
              <p className="text-xs text-[#6f785b] leading-relaxed max-w-xs">
                Articles and technical writing will appear here once published. Add real blog posts to{" "}
                <code className="bg-[#ede7d8] px-1 py-0.5 rounded text-[#2c3224] font-bold">
                  src/data/blogs.ts
                </code>
                .
              </p>
            </div>

            <div className="w-full max-w-sm p-4 rounded-xl bg-[#fff8eb] border-2 border-[#e5b932] shadow-[2px_2px_0px_rgba(229,185,50,0.3)] text-left space-y-2">
              <div className="text-xs font-mono font-bold text-[#785b12] uppercase tracking-wider">
                ?? How to add a blog post
              </div>
              <ol className="text-xs text-[#68531e] space-y-1.5 leading-relaxed list-decimal list-inside">
                <li>Open <code className="bg-[#f6ebd1] px-1 rounded font-bold">src/data/blogs.ts</code></li>
                <li>Add an entry to the <code className="bg-[#f6ebd1] px-1 rounded font-bold">BLOG_POSTS</code> array</li>
                <li>Include the published article URL, title, summary, and tags</li>
                <li>The blog window will automatically render it</li>
              </ol>
            </div>
          </div>
        ) : (
          /* Article List */
          <div className="space-y-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="p-3.5 sm:p-4 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] space-y-2 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-0.5 flex-1">
                    <h3 className="text-sm font-bold text-[#2c3224] group-hover:text-[#e07a38] transition-colors">
                      {post.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#6f785b]">
                      {post.publishedAt && (
                        <span>{new Date(post.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
                      )}
                      {post.readingTimeMin && (
                        <span className="flex items-center gap-0.5">
                          <Clock className="w-3 h-3" />
                          {post.readingTimeMin} min read
                        </span>
                      )}
                    </div>
                  </div>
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

                <p className="text-xs text-[#444c37] leading-relaxed">{post.summary}</p>

                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#ede7d8] border border-[#2c3224]/20 text-[#363e2d]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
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
