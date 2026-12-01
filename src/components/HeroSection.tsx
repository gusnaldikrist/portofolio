"use client";

import { useState } from "react";
import { ArrowUpRight, GraduationCap, User } from "lucide-react";
import { WindowChrome } from "@/components/WindowChrome";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import type { ProfileInfo } from "@/data/portfolio";

interface HeroSectionProps {
  profile: ProfileInfo;
  focused?: boolean;
  onFocus?: () => void;
}

export function HeroSection({
  profile,
  focused = false,
  onFocus,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="profil"
      aria-labelledby="hero-name"
      className="mx-auto w-full max-w-[1040px] scroll-mt-16"
    >
      <WindowChrome
        windowName="Profil"
        collapsible
        title={
          <div className="flex items-center gap-2 pl-1">
            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[#0F172A]/10"
            />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#1D4ED8]/12 text-[#1D4ED8]">
              <User className="h-3 w-3" strokeWidth={2.4} />
            </span>
            <span className="text-xs font-semibold tracking-tight text-[#0F172A]">
              Profil
            </span>
            <span className="hidden font-mono text-[11px] text-slate-600 sm:inline">
              / {profile.shortName.toLowerCase()}
            </span>
          </div>
        }
        rightSlot={
          <span className="hidden font-mono text-[10px] font-medium text-slate-600 sm:inline">
            {profile.location}
          </span>
        }
        focused={focused}
        alwaysColorLights
        onFocus={onFocus}
        bodyClassName="px-5 py-4 sm:px-7 sm:py-5 lg:px-8 lg:py-5"
      >
        <div className="flex flex-col items-center gap-4 text-center sm:grid sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-6 sm:gap-y-4 sm:text-left lg:grid-cols-[auto_1fr_auto] lg:gap-7">
          {/* Borderless Portrait blended into frosted surface */}
          <div className="relative h-[116px] w-[116px] shrink-0 overflow-hidden rounded-2xl shadow-[0_10px_28px_rgba(15,23,42,0.1)] sm:h-[132px] sm:w-[132px] lg:h-[144px] lg:w-[144px]">
            {!imgError ? (
              <>
                <img
                  src={profile.avatarSrc}
                  alt={`Foto profil ${profile.name}`}
                  width={144}
                  height={144}
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1D4ED8]/25 via-transparent to-[#0F172A]/20 mix-blend-color"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.45)]"
                />
              </>
            ) : (
              <div
                aria-label={profile.name}
                className="flex h-full w-full items-center justify-center bg-[#0F172A] font-mono text-xl font-bold text-white"
              >
                GK
              </div>
            )}
          </div>

          {/* Identity: Badge + Single Page H1 + Tagline */}
          <div className="flex min-w-0 flex-col items-center gap-1.5 sm:items-start">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#DBEAFE] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#1D4ED8]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]"
              />
              <span>{profile.roleBadge}</span>
            </div>

            <h1
              id="hero-name"
              className="text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.15] tracking-tight text-[#0F172A]"
            >
              {profile.name}
            </h1>

            <p className="max-w-[58ch] text-sm leading-relaxed text-[#334155] sm:text-[15px]">
              {profile.bio}
            </p>
          </div>

          {/* Actions: CV + Email + Social Icons */}
          <div className="flex w-full flex-col items-center gap-2.5 border-t border-[#CBD5E1]/65 pt-4 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:col-span-1 lg:w-[270px] lg:flex-col lg:items-stretch lg:border-l lg:border-t-0 lg:border-[#CBD5E1]/65 lg:pl-7 lg:pt-0">
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row lg:w-full lg:flex-col">
              <a
                href={profile.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 sm:min-h-[40px] sm:w-auto lg:w-full"
              >
                <span>Unduh CV Lengkap (PDF)</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </a>

              <div className="w-full sm:w-[230px] lg:w-full">
                <CopyEmailButton email={profile.email} />
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 lg:justify-end">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 motion-reduce:transition-none sm:h-9 sm:w-9"
              >
                <svg
                  className="h-[16px] w-[16px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 motion-reduce:transition-none sm:h-9 sm:w-9"
              >
                <svg
                  className="h-[15px] w-[15px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>

              <a
                href={profile.links.scholar}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Scholar"
                title="Google Scholar"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 motion-reduce:transition-none sm:h-9 sm:w-9"
              >
                <GraduationCap className="h-[16px] w-[16px]" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </WindowChrome>
    </section>
  );
}
