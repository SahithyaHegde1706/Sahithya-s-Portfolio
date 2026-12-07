"use client";

import React, { useState } from "react";
import {
  Mail,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  FolderGit2,
  User,
  Globe,
  Send,
} from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";
import type { WindowId } from "@/types/desktop";

interface ContactContentProps {
  onNavigate: (id: NonNullable<WindowId>) => void;
  onClose: () => void;
}

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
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

export function ContactContent({ onNavigate, onClose }: ContactContentProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const renderChannelIcon = (icon: string) => {
    switch (icon) {
      case "github":
        return <GithubIcon className="w-4 h-4 text-white" />;
      case "linkedin":
        return (
          <span className="font-bold text-xs text-white leading-none">in</span>
        );
      case "twitter":
        return <span className="font-bold text-xs text-white leading-none">𝕏</span>;
      default:
        return <Globe className="w-4 h-4 text-white" />;
    }
  };

  const getChannelBadgeBg = (icon: string) => {
    switch (icon) {
      case "github":
        return "bg-[#23282d]";
      case "linkedin":
        return "bg-[#2f8ed6]";
      case "twitter":
        return "bg-[#111111]";
      default:
        return "bg-[#6f785b]";
    }
  };

  return (
    <div className="space-y-5">
      {/* Contact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#ded5c2]">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#ede7d8] border border-[#2c3224]/30 shadow-[1px_1px_0px_rgba(44,50,36,0.25)]">
            <Mail className="w-5 h-5 text-[#e07a38]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#2c3224] tracking-tight">
              Get in Touch
            </h2>
            <p className="text-xs text-[#6f785b] font-medium">
              Direct communication channels & professional network.
            </p>
          </div>
        </div>

        <span className="self-start sm:self-auto font-mono text-[11px] px-2.5 py-1 rounded bg-[#ede7d8] border border-[#2c3224]/30 text-[#4c543f] font-semibold">
          {CONTACT_CONFIG.location}
        </span>
      </div>

      {/* Friendly Invitation Message */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-[#f4efe4] border border-[#dcd3bf] space-y-1.5">
        <h3 className="text-xs font-mono uppercase font-bold text-[#e07a38] tracking-wider">
          {CONTACT_CONFIG.headline}
        </h3>
        <p className="text-xs sm:text-sm text-[#3c4432] leading-relaxed">
          {CONTACT_CONFIG.invitation}
        </p>
      </div>

      {/* Primary Email Action Card */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[3px_3px_0px_rgba(44,50,36,0.35)] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#6f785b] text-white border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] shrink-0">
              <Send className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase font-semibold text-[#6f785b] tracking-wider">
                Direct Email
              </div>
              <div className="text-sm sm:text-base font-mono font-bold text-[#2c3224] break-all">
                {CONTACT_CONFIG.email}
              </div>
            </div>
          </div>

          {!CONTACT_CONFIG.isEmailConfigured && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f6d258]/30 border border-[#e5b932] text-[11px] font-mono text-[#785b12] font-semibold self-start sm:self-center"
              title="Placeholder active until you configure your real email in src/data/contact.ts"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#e07a38]" />
              <span>Placeholder email</span>
            </span>
          )}
        </div>

        {/* Action Buttons for Email */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href={`mailto:${CONTACT_CONFIG.email}?subject=Hello%20Sahithya%20-%20Portfolio%20Inquiry`}
            className="px-4 py-2 bg-[#6f785b] hover:bg-[#5f684c] active:bg-[#525a42] text-white rounded-lg border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] transition-all hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6f785b]"
            aria-label={`Send email to ${CONTACT_CONFIG.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Compose Email</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-3 py-2 bg-[#ede7d8] hover:bg-[#e2dac9] active:bg-[#d8cfbd] text-[#2c3224] rounded-lg border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] transition-all hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2c3224]"
            aria-label="Copy email address to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#6f785b]" />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Social & Professional Channels */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#6f785b] font-semibold">
          Social & Developer Profiles
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CONTACT_CONFIG.channels.map((channel) => (
            <div
              key={channel.id}
              className="p-3.5 rounded-xl bg-[#faf7f0] border-2 border-[#2c3224] shadow-[2px_2px_0px_rgba(44,50,36,0.3)] flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-md ${getChannelBadgeBg(
                        channel.icon
                      )} flex items-center justify-center border border-[#2c3224]`}
                    >
                      {renderChannelIcon(channel.icon)}
                    </div>
                    <span className="text-xs font-bold text-[#2c3224]">
                      {channel.label}
                    </span>
                  </div>

                  {!channel.isConfigured && (
                    <span
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#f6d258]/30 border border-[#e5b932] text-[#785b12]"
                      title="Placeholder link — update in src/data/contact.ts"
                    >
                      Pending
                    </span>
                  )}
                </div>

                <div className="text-[11px] font-mono font-semibold text-[#e07a38] truncate">
                  {channel.handle}
                </div>

                <p className="text-[11px] text-[#4c543f] leading-snug">
                  {channel.description}
                </p>
              </div>

              {channel.isConfigured ? (
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-1 px-2.5 py-1.5 rounded-md bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border border-[#2c3224] shadow-[1px_1px_0px_#2c3224] text-[11px] font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#6f785b]"
                  aria-label={`Open ${channel.label} in new tab`}
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span
                  className="w-full mt-1 px-2.5 py-1.5 rounded-md bg-[#f2ecde] text-[#869176] border border-[#d6ccb6] text-[11px] font-mono flex items-center justify-center gap-1 select-none"
                  title="Configure in src/data/contact.ts to enable link"
                >
                  <span>Config pending</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="pt-3 border-t border-[#ded5c2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate("profile")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#ebe3d3] hover:bg-[#ded4c0] text-[#2c3224] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <User className="w-3.5 h-3.5 text-[#6f785b]" />
            <span>Profile</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-[#ede7d8] hover:bg-[#e2dac9] text-[#2c3224] border border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center gap-1.5 font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#e07a38]" />
            <span>View Projects</span>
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
