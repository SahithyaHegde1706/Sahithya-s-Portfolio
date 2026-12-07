"use client";

import React, { useEffect, useRef } from "react";
import { AlertTriangle, Download } from "lucide-react";

interface ResumeConfirmContentProps {
  onClose: () => void;
}

export function ResumeConfirmContent({ onClose }: ResumeConfirmContentProps) {
  const downloadButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    downloadButtonRef.current?.focus();
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Sahithya_Hegde_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
  };

  return (
    <div className="space-y-5">
      {/* Retro Warning Message Panel */}
      <div className="p-4 rounded-xl bg-[#fff8eb] border-2 border-[#e5b932] shadow-[2px_2px_0px_rgba(44,50,36,0.2)] flex items-start gap-3.5">
        <div
          className="w-10 h-10 rounded-lg bg-[#f6d258] border-2 border-[#2c3224] shadow-[1.5px_1.5px_0px_#2c3224] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <AlertTriangle className="w-5 h-5 text-[#2c3224]" />
        </div>

        <div className="space-y-1 min-w-0">
          <p
            id="resume-confirm-message"
            className="text-sm sm:text-base font-semibold text-[#2c3224] leading-snug"
          >
            Would you like to download my resume?
          </p>
          <p className="text-xs font-mono text-[#6f785b] break-all">
            Sahithya_Hegde_Resume.pdf
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 border-t border-[#ded5c2] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 bg-[#ebe3d3] hover:bg-[#dfd5c2] active:bg-[#d6cbaf] text-[#2c3224] rounded-lg border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] transition-all hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm font-semibold flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c3224]"
        >
          Cancel
        </button>

        <button
          ref={downloadButtonRef}
          type="button"
          onClick={handleDownload}
          className="px-4 py-2 bg-[#6f785b] hover:bg-[#5f684c] active:bg-[#525a42] text-white rounded-lg border-2 border-[#2c3224] shadow-[2px_2px_0px_#2c3224] transition-all hover:-translate-y-0.5 active:translate-y-0 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6f785b]"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Download Resume</span>
        </button>
      </div>
    </div>
  );
}
