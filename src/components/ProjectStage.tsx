"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig, motion, type PanInfo } from "motion/react";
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
import { getSignedCircularOffset, wrapIndex } from "@/components/coverflowUtils";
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
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={currentShot.src}
          src={currentShot.src}
          alt={currentShot.alt}
          draggable={false}
          initial={{ opacity: 0.4, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.4 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onError={() =>
            setFailedSrcs((prev) => ({ ...prev, [currentShot.src]: true }))
          }
          className="h-full w-full select-none object-cover object-top"
        />
      </AnimatePresence>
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

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export function ProjectStage({ projects }: ProjectStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeProject = projects[activeIndex];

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

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      selectProject(activeIndex + 1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      selectProject(activeIndex - 1);
    }
  };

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
    <MotionConfig reducedMotion="user">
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
            <span aria-hidden="true" className="text-[#CBD5E1]">
              |
            </span>
            <span>Geser gambar, pilih lewat dock, atau klik panah</span>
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

        {/* Desktop 3D Perspective Coverflow Stage with Edge Fade Mask */}
        <div
          className="relative hidden h-[470px] w-full items-center justify-center overflow-x-clip lg:flex"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          {projects.map((project, idx) => {
            const offset = getSignedCircularOffset(idx, activeIndex, projects.length);
            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);

            const xPercent =
              offset === 0
                ? "0%"
                : offset === -1
                  ? "-52%"
                  : offset === 1
                    ? "52%"
                    : offset < 0
                      ? "-88%"
                      : "88%";
            const rotateY =
              offset === 0 ? 0 : offset === -1 ? 18 : offset === 1 ? -18 : offset < 0 ? 24 : -24;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.76 : 0.6;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0;
            const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;

            return (
              <motion.div
                key={project.id}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={isCenter ? handleDragEnd : undefined}
                onClick={() => {
                  if (!isCenter) selectProject(idx);
                }}
                animate={{
                  x: xPercent,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={SPRING_TRANSITION}
                style={{
                  transformPerspective: 900,
                  zIndex,
                  pointerEvents: absOffset > 1 ? "none" : "auto",
                }}
                className={`absolute w-[690px] ${
                  isCenter ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                }`}
              >
                <GlassPanel
                  variant={isCenter ? "elevated" : "default"}
                  className="flex flex-col gap-2.5 rounded-3xl p-3"
                >
                  {/* Thin Adaptive Title Bar */}
                  <div
                    onPointerDown={(e) => e.stopPropagation()}
                    className="flex items-center justify-between gap-3 px-1.5 pt-0.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div aria-hidden="true" className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                      </div>
                      <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white/80 px-2.5 py-1 font-mono text-[11px] text-[#475569]">
                        <WindowIcon type={project.windowType} />
                        <span className="truncate">{project.titleBarLabel}</span>
                      </div>
                    </div>

                    {isCenter ? (
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Perbesar screenshot ${project.title}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#E2E8F0]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F172A] transition-colors hover:bg-[#CBD5E1] cursor-pointer"
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>Perbesar</span>
                      </button>
                    ) : (
                      <span className="font-mono text-[10px] font-bold text-[#64748B]">
                        {project.indexLabel}
                      </span>
                    )}
                  </div>

                  {/* Pure Unobstructed 16:10 Screenshot Area */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#CBD5E1]/80 bg-[#F8FAFC]">
                    <ScreenshotSurface
                      project={project}
                      slideIndex={isCenter ? slideIndex : 0}
                    />

                    {isCenter && project.screenshots.length > 1 && (
                      <div
                        onPointerDown={(e) => e.stopPropagation()}
                        className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            stepSlide(-1);
                          }}
                          aria-label="Screenshot sebelumnya"
                          className="p-0.5 hover:text-[#93C5FD] cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span>
                          0{slideIndex + 1} / 0{project.screenshots.length}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            stepSlide(1);
                          }}
                          aria-label="Screenshot berikutnya"
                          className="p-0.5 hover:text-[#93C5FD] cursor-pointer"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Single-Card Draggable Screenshot Stage */}
        <motion.div
          key={activeProject.id}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          className="lg:hidden"
        >
          <GlassPanel
            variant="elevated"
            className="flex flex-col gap-2.5 rounded-3xl p-2.5 sm:p-3"
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white/75 px-2.5 py-1 font-mono text-[11px] text-[#475569]">
                <WindowIcon type={activeProject.windowType} />
                <span className="truncate">{activeProject.titleBarLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Perbesar screenshot ${activeProject.title}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#E2E8F0]/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F172A] cursor-pointer"
              >
                <Maximize2 className="h-3 w-3" />
                <span>Perbesar</span>
              </button>
            </div>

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
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label="Screenshot sebelumnya"
                    className="p-0.5 cursor-pointer"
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
                    className="p-0.5 cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </GlassPanel>
        </motion.div>

        {/* Dedicated Stable Info Bar Below Coverflow (Zero Drag Conflict) */}
        <GlassPanel
          variant="default"
          className="mx-auto flex w-full max-w-[820px] flex-col justify-between gap-3 rounded-2xl px-5 py-4 sm:flex-row sm:items-center"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col justify-between gap-3 sm:flex-row sm:items-center"
            >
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
            </motion.div>
          </AnimatePresence>
        </GlassPanel>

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
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                    isActive
                      ? "bg-[#1D4ED8] font-bold text-white shadow-sm"
                      : "font-medium text-[#475569] hover:-translate-y-0.5 hover:bg-white/80 hover:text-[#0F172A]"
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
    </MotionConfig>
  );
}
