"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import type { ProfileInfo } from "@/data/portfolio";

interface FooterProps {
  profile: ProfileInfo;
}

export function Footer({ profile }: FooterProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast("Email berhasil disalin");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-[#CBD5E1]/70 px-1 pt-5 pb-4 font-mono text-[11px] text-[#475569] sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 sm:justify-start">
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={`Salin alamat email ${profile.email}`}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-[#0F172A] transition-colors hover:bg-slate-100 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600" strokeWidth={2.4} />
          ) : (
            <Copy className="h-3.5 w-3.5 text-slate-400" strokeWidth={2} />
          )}
          <span>{profile.email}</span>
        </button>

        <span aria-hidden="true" className="text-[#CBD5E1]">
          ·
        </span>

        <a
          href={profile.cvPdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-slate-600 transition hover:bg-blue-50/70 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Unduh CV (PDF)</span>
        </a>

        <span aria-hidden="true" className="text-[#CBD5E1]">
          ·
        </span>

        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md px-1.5 py-1 hover:text-[#0F172A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
        >
          GitHub
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md px-1.5 py-1 hover:text-[#0F172A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
        >
          LinkedIn
        </a>
        <a
          href={profile.links.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md px-1.5 py-1 hover:text-[#0F172A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
        >
          Scholar
        </a>
      </div>

      <p>© 2026 {profile.name} · gusnaldi.os</p>
    </footer>
  );
}
