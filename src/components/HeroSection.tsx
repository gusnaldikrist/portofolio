"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import type { ProfileInfo } from "@/data/portfolio";

interface HeroSectionProps {
  profile: ProfileInfo;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="profil" aria-labelledby="hero-name" className="w-full scroll-mt-6">
      <GlassPanel
        variant="elevated"
        className="rounded-3xl p-6 sm:p-8 lg:px-9 lg:py-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          {/* Left: Portrait + Identity + Bio */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 lg:max-w-[70%]">
            <div className="w-fit shrink-0 rounded-2xl border border-white/90 bg-white/75 p-1.5 shadow-sm">
              {!imgError ? (
                <img
                  src={profile.avatarSrc}
                  alt={profile.name}
                  onError={() => setImgError(true)}
                  className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24"
                />
              ) : (
                <div
                  aria-label={profile.name}
                  className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#0F172A] font-mono text-xl font-bold text-white sm:h-24 sm:w-24"
                >
                  GK
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#DBEAFE] px-3 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]"
                />
                <span>{profile.roleBadge}</span>
              </div>

              <h1
                id="hero-name"
                className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[34px] lg:leading-[1.15]"
              >
                {profile.name}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                {profile.bio}
              </p>
            </div>
          </div>

          {/* Right: Spacious Action Stack */}
          <div className="flex w-full flex-col gap-2.5 lg:w-[290px] lg:shrink-0">
            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
            >
              <span>Unduh CV Lengkap (PDF)</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </a>

            <CopyEmailButton email={profile.email} />

            <div className="mt-0.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] font-medium text-[#1D4ED8] lg:justify-end">
              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:underline"
              >
                <span>Google Scholar</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}
