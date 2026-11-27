"use client";

import { useCallback, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Maximize2,
  Monitor,
  Puzzle,
} from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import { ScreenshotLightbox } from "@/components/ScreenshotLightbox";
import { getNeighborIndices, wrapIndex } from "@/components/coverflowUtils";
import type { ProjectItem, WindowType } from "@/data/portfolio";

interface ProjectStageProps {
  projects: ProjectItem[];
}

function WindowIcon({ type }: { type: WindowType }) {
  if (type === "web") return <Globe className="h-3.5 w-3.5 text-[#1D4ED8]" />;
  if (type === "plugin") return <Puzzle className="h-3.5 w-3.5 text-[#D97706]" />;
  return <Monitor className="h-3.5 w-3.5 text-[#334155]" />;
}

function ScreenshotSurface({
  project,
  slideIndex,
}: {
  project: ProjectItem;
  slideIndex: number;
}) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const currentShot = project.screenshots[slideIndex] ?? project.screenshots[0];
  const hasFailed = failedSrcs[currentShot.src];

  if (!hasFailed) {
    return (
      <img
        src={currentShot.src}
        alt={currentShot.alt}
        onError={() =>
          setFailedSrcs((prev) => ({ ...prev, [currentShot.src]: true }))
        }
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0] p-6 text-center">
      <span className="rounded-full bg-[#DBEAFE] px-3 py-1 font-mono text-[11px] font-semibold text-[#1D4ED8]">
        {project.indexLabel} · {project.category}
      </span>
      <p className="mt-3 max-w-md text-sm font-semibold text-[#0F172A]">
        {currentShot.caption}
      </p>
      <p className="mt-1.5 font-mono text-[11px] text-[#64748B]">
        Menunggu aset screenshot: {currentShot.src}
      </p>
    </div>
  );
}

export function ProjectStage({ projects }: ProjectStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeProject = projects[activeIndex];
  const { prevIndex, nextIndex } = getNeighborIndices(activeIndex, projects.length);
  const prevProject = projects[prevIndex];
  const nextProject = projects[nextIndex];

  const selectProject = (index: number) => {
    setActiveIndex(wrapIndex(index, projects.length));
    setSlideIndex(0);
  };

  const stepSlide = useCallback(
    (delta: number) => {
      const total = activeProject.screenshots.length;
      if (total <= 1) return;
      setSlideIndex((prev) => wrapIndex(prev + delta, total));
    },
    [activeProject.screenshots.length]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectProject(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      selectProject(activeIndex + 1);
    }
  };

  return (
    <section
      id="projek"
      aria-labelledby="projek-heading"
      onKeyDown={handleKeyDown}
      className="flex w-full flex-col gap-4"
    >
      {/* Clear UX Section Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
            ● Etalase Karya
          </p>
          <h2
            id="projek-heading"
            className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[26px]"
          >
            Projek &amp; Tools yang Dibangun
          </h2>
          <p className="mt-0.5 text-sm text-[#475569]">
            5 sistem web, aplikasi desktop, dan plugin SLiMS untuk efisiensi operasional perpustakaan.
          </p>
        </div>

        <GlassPanel className="hidden w-fit items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-[#475569] sm:inline-flex">
          <span className="font-bold text-[#1D4ED8]">
            {activeProject.indexLabel} / 0{projects.length}
          </span>
          <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
          <span>Pilih lewat dock di bawah atau klik panah</span>
        </GlassPanel>
      </div>

      {/* Mobile Pill Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => selectProject(idx)}
              className={`shrink-0 rounded-full px-3.5 py-2 font-mono text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#1D4ED8] text-white shadow-sm"
                  : "glass-panel text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {project.dockLabel}
            </button>
          );
        })}
      </div>

      {/* Spatial Coverflow Stage */}
      <div className="relative flex w-full items-center justify-center">
        {/* Left Peeking Window (Desktop Only) */}
        <button
          type="button"
          onClick={() => selectProject(prevIndex)}
          aria-label={`Lihat projek sebelumnya: ${prevProject.title}`}
          className="glass-panel absolute left-0 z-10 hidden w-[360px] -translate-x-8 scale-90 flex-col gap-2 rounded-2xl p-3 text-left opacity-65 blur-[0.6px] transition-all duration-300 hover:opacity-90 hover:blur-0 lg:flex cursor-pointer"
        >
          <span className="font-mono text-[10px] font-bold text-[#475569]">
            ← {prevProject.dockLabel}
          </span>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#CBD5E1]/70">
            <ScreenshotSurface project={prevProject} slideIndex={0} />
          </div>
        </button>

        {/* Center Active 16:10 Floating Glass Window */}
        <GlassPanel
          variant="elevated"
          className="relative z-20 flex w-full max-w-[820px] flex-col gap-3 rounded-3xl p-2.5 sm:p-3.5"
        >
          {/* Thin Adaptive Title Bar */}
          <div className="flex items-center justify-between gap-3 px-2 pt-0.5">
            <div className="flex min-w-0 items-center gap-3">
              <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white/75 px-2.5 py-1 font-mono text-[11px] text-[#475569]">
                <WindowIcon type={activeProject.windowType} />
                <span className="truncate">{activeProject.titleBarLabel}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Perbesar screenshot ${activeProject.title}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#E2E8F0]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F172A] transition-colors hover:bg-[#CBD5E1] cursor-pointer"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Perbesar</span>
            </button>
          </div>

          {/* Pure Unobstructed 16:10 Screenshot Area */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#CBD5E1]/80 bg-[#F8FAFC]">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Buka preview layar penuh ${activeProject.title}`}
              className="h-full w-full cursor-zoom-in text-left"
            >
              <ScreenshotSurface project={activeProject} slideIndex={slideIndex} />
            </button>

            {activeProject.screenshots.length > 1 && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Screenshot sebelumnya"
                  className="p-0.5 hover:text-[#93C5FD] cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span>
                  0{slideIndex + 1} / 0{activeProject.screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Screenshot berikutnya"
                  className="p-0.5 hover:text-[#93C5FD] cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Separate Info Bar Below Screenshot (Zero Overlay) */}
          <div className="flex flex-col justify-between gap-3 px-2 pb-1 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
                  {activeProject.title}
                </h3>
                <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                  {activeProject.badge}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                {activeProject.summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>Kunjungi</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white/85 px-3 py-2 font-mono text-[11px] font-medium text-[#0F172A] transition-colors hover:bg-white"
                >
                  <Code2 className="h-3.5 w-3.5 text-[#475569]" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </GlassPanel>

        {/* Right Peeking Window (Desktop Only) */}
        <button
          type="button"
          onClick={() => selectProject(nextIndex)}
          aria-label={`Lihat projek berikutnya: ${nextProject.title}`}
          className="glass-panel absolute right-0 z-10 hidden w-[360px] translate-x-8 scale-90 flex-col gap-2 rounded-2xl p-3 text-left opacity-65 blur-[0.6px] transition-all duration-300 hover:opacity-90 hover:blur-0 lg:flex cursor-pointer"
        >
          <span className="font-mono text-[10px] font-bold text-[#475569]">
            {nextProject.dockLabel} →
          </span>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#CBD5E1]/70">
            <ScreenshotSurface project={nextProject} slideIndex={0} />
          </div>
        </button>
      </div>

      {/* Floating App Dock (Desktop) */}
      <div className="hidden justify-center lg:flex">
        <GlassPanel
          variant="dock"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5"
        >
          <button
            type="button"
            onClick={() => selectProject(activeIndex - 1)}
            aria-label="Projek sebelumnya"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#475569] transition-colors hover:bg-white hover:text-[#0F172A] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectProject(idx)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1D4ED8] font-bold text-white shadow-sm"
                    : "font-medium text-[#475569] hover:scale-105 hover:bg-white/80 hover:text-[#0F172A]"
                }`}
              >
                {project.dockLabel}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => selectProject(activeIndex + 1)}
            aria-label="Projek berikutnya"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#475569] transition-colors hover:bg-white hover:text-[#0F172A] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </GlassPanel>
      </div>

      <ScreenshotLightbox
        project={lightboxOpen ? activeProject : null}
        slideIndex={slideIndex}
        onClose={() => setLightboxOpen(false)}
        onStepSlide={stepSlide}
      />
    </section>
  );
}
