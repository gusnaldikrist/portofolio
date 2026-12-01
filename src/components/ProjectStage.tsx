"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Globe,
  Layers,
  Maximize2,
  Monitor,
  Puzzle,
} from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import { WindowChrome } from "@/components/WindowChrome";
import { ScreenshotLightbox } from "@/components/ScreenshotLightbox";
import {
  getContinuousCircularOffset,
  getSignedCircularOffset,
  wrapIndex,
} from "@/components/coverflowUtils";
import type { ProjectItem, WindowType } from "@/data/portfolio";

interface ProjectStageProps {
  projects: ProjectItem[];
  focused?: boolean;
  onFocus?: () => void;
  externalSelect?: { index: number; nonce: number } | null;
}

function getTabLabel(dockLabel: string) {
  return dockLabel.replace(/^\d+\s+/, "");
}

function BrowserTabBar({
  projects,
  activeIndex,
  onSelect,
  layoutPrefix,
}: {
  projects: ProjectItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
  layoutPrefix: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const list = listRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!list || !activeTab) return;
    const targetLeft =
      activeTab.offsetLeft - (list.clientWidth - activeTab.offsetWidth) / 2;
    list.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = wrapIndex(idx + 1, projects.length);
    } else if (e.key === "ArrowLeft") {
      nextIdx = wrapIndex(idx - 1, projects.length);
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = projects.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      e.stopPropagation();
      onSelect(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Projek dan tools yang dibangun"
      aria-describedby="projek-desc"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 12px, black calc(100% - 12px), transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 12px, black calc(100% - 12px), transparent 100%)",
      }}
      className="flex items-center gap-1 overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {projects.map((project, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={project.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            role="tab"
            type="button"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(idx);
            }}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
            className={`relative shrink-0 rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer ${
              isActive
                ? "font-bold text-white"
                : "font-medium text-[#475569] hover:bg-white/75 hover:text-[#0F172A]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={`${layoutPrefix}-active-tab`}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 32,
                  mass: 0.8,
                }}
                aria-hidden="true"
                className="absolute inset-0 rounded-lg bg-[#1D4ED8] shadow-xs"
              />
            )}
            <span className="relative z-10">{getTabLabel(project.dockLabel)}</span>
          </button>
        );
      })}
    </div>
  );
}

function WindowIcon({ type }: { type: WindowType }) {
  if (type === "web") return <Globe className="h-3.5 w-3.5 text-[#1D4ED8]" />;
  if (type === "plugin") return <Puzzle className="h-3.5 w-3.5 text-[#D97706]" />;
  return <Monitor className="h-3.5 w-3.5 text-[#334155]" />;
}

function ScreenshotSurface({
  project,
  slideIndex,
  isPriority = false,
}: {
  project: ProjectItem;
  slideIndex: number;
  isPriority?: boolean;
}) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();
  const currentShot = project.screenshots[slideIndex] ?? project.screenshots[0];
  const hasFailed = failedSrcs[currentShot.src];

  if (!hasFailed) {
    return (
      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={currentShot.src}
          src={currentShot.src}
          alt={currentShot.alt}
          width={1280}
          height={800}
          loading={isPriority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          initial={shouldReduceMotion ? false : { opacity: 0.4, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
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

export function ProjectStage({
  projects,
  focused = true,
  onFocus,
  externalSelect,
}: ProjectStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number>(0);
  const pointerStartX = useRef<number | null>(null);
  const dragStartPosRef = useRef(0);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const wasFocusedOnPointerDownRef = useRef(focused);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isStagePaused, setIsStagePaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeProject = projects[activeIndex];
  const isAutoSlideActive =
    !isStagePaused &&
    !isDraggingUI &&
    !lightboxOpen &&
    !isTabHidden &&
    !shouldReduceMotion;

  const apply3DTransforms = useCallback(() => {
    const stageW = stageRef.current?.clientWidth ?? 1200;
    const stepX = Math.min(390, stageW * 0.34);

    cardsRef.current.forEach((el, i) => {
      if (!el) return;
      const d = getContinuousCircularOffset(i, posRef.current, projects.length);
      const a = Math.min(Math.abs(d), 2.5);
      const tx = d * stepX;
      const ry = Math.max(-1, Math.min(1, -d)) * Math.min(a, 1.25) * 24;
      const sc = 1 - a * 0.14;
      const op = 1 - Math.min(a / 2.1, 0.88);
      const z = 100 - Math.round(a * 20);

      el.style.transform = `perspective(1400px) translate3d(${tx}px, 0px, 0px) rotateY(${ry}deg) scale(${sc})`;
      el.style.opacity = String(op);
      el.style.zIndex = String(z);
      el.style.pointerEvents = a > 1.35 ? "none" : "auto";
    });
  }, [projects.length]);

  const startLoop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      const diff = targetRef.current - posRef.current;
      if (reduce || Math.abs(diff) < 0.001) {
        posRef.current = targetRef.current;
        apply3DTransforms();
        return;
      }
      posRef.current += diff * 0.12;
      apply3DTransforms();
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [apply3DTransforms]);

  useEffect(() => {
    apply3DTransforms();
    const onResize = () => apply3DTransforms();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [apply3DTransforms]);

  const selectProject = useCallback(
    (nextTarget: number) => {
      const wrapped = wrapIndex(nextTarget, projects.length);
      const signedDelta = getSignedCircularOffset(
        wrapped,
        activeIndex,
        projects.length
      );
      targetRef.current += signedDelta;
      setActiveIndex(wrapped);
      setSlideIndex(0);
      startLoop();
    },
    [activeIndex, projects.length, startLoop]
  );

  useEffect(() => {
    if (!externalSelect) return;
    selectProject(externalSelect.index);
  }, [externalSelect, selectProject]);

  const stepBy = useCallback(
    (delta: number, shouldFocus = true) => {
      if (shouldFocus) onFocus?.();
      targetRef.current += delta;
      setActiveIndex((prev) => wrapIndex(prev + delta, projects.length));
      setSlideIndex(0);
      startLoop();
    },
    [onFocus, projects.length, startLoop]
  );

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isAutoSlideActive) return;
    const timer = window.setInterval(() => {
      stepBy(1, false);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [activeIndex, isAutoSlideActive, stepBy]);

  const stepSlide = useCallback(
    (delta: number) => {
      const total = activeProject.screenshots.length;
      if (total <= 1) return;
      setSlideIndex((prev) => wrapIndex(prev + delta, total));
    },
    [activeProject.screenshots.length]
  );

  const handleMobileDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      stepBy(1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      stepBy(-1);
    }
  };

  const handleStagePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    wasFocusedOnPointerDownRef.current = focused;
    onFocus?.();
    cancelAnimationFrame(rafRef.current);
    isDraggingRef.current = true;
    didDragRef.current = false;
    pointerStartX.current = e.clientX;
    dragStartPosRef.current = posRef.current;
    setIsDraggingUI(true);
  };

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current || pointerStartX.current === null) return;
      const dx = e.clientX - pointerStartX.current;
      if (Math.abs(dx) > 10) {
        didDragRef.current = true;
      }
      if (!didDragRef.current) return;
      const stageW = stageRef.current?.clientWidth ?? 1200;
      const stepX = Math.min(390, stageW * 0.34);
      posRef.current = dragStartPosRef.current - dx / stepX;
      apply3DTransforms();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDraggingRef.current || pointerStartX.current === null) return;
      const dx = e.clientX - pointerStartX.current;
      isDraggingRef.current = false;
      pointerStartX.current = null;
      setIsDraggingUI(false);

      if (didDragRef.current) {
        if (dx < -45) {
          targetRef.current = Math.round(dragStartPosRef.current) + 1;
          setActiveIndex((prev) => wrapIndex(prev + 1, projects.length));
          setSlideIndex(0);
        } else if (dx > 45) {
          targetRef.current = Math.round(dragStartPosRef.current) - 1;
          setActiveIndex((prev) => wrapIndex(prev - 1, projects.length));
          setSlideIndex(0);
        }
        startLoop();
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 50);
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [apply3DTransforms, projects.length, startLoop]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    }
  };

  return (
    <section
      id="projek"
      aria-roledescription="carousel"
      aria-label="Etalase Karya"
      aria-describedby="projek-desc"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsStagePaused(true)}
      onMouseLeave={() => setIsStagePaused(false)}
      onFocusCapture={() => setIsStagePaused(true)}
      onBlurCapture={() => setIsStagePaused(false)}
      className="flex w-full scroll-mt-16 flex-col gap-3"
    >
      <p id="projek-desc" className="sr-only">
        5 sistem web, aplikasi desktop, dan plugin SLiMS untuk efisiensi operasional perpustakaan.
      </p>

      {/* Desktop 3D Perspective Stage (Z-depth translate3d + rotateY + Edge Mask, no hover-scrubbing) */}
      <div
        className="relative hidden h-[555px] w-full items-center justify-center overflow-x-hidden overflow-y-visible py-2 lg:flex xl:h-[595px]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div
          ref={stageRef}
          onPointerDown={handleStagePointerDown}
          className="relative flex h-full w-full select-none items-center justify-center"
        >
          {/* Floating Left/Right Carousel Buttons */}
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              stepBy(-1);
            }}
            aria-label="Geser ke projek sebelumnya"
            className="glass-dock absolute left-4 z-[120] flex h-11 w-11 items-center justify-center rounded-full text-[#0F172A] shadow-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              stepBy(1);
            }}
            aria-label="Geser ke projek berikutnya"
            className="glass-dock absolute right-4 z-[120] flex h-11 w-11 items-center justify-center rounded-full text-[#0F172A] shadow-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {projects.map((project, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                onClick={() => {
                  if (didDragRef.current) return;
                  if (!isCenter) {
                    onFocus?.();
                    selectProject(idx);
                  } else if (!wasFocusedOnPointerDownRef.current) {
                    onFocus?.();
                  } else {
                    setLightboxOpen(true);
                  }
                }}
                className={`group absolute w-[720px] xl:w-[790px] will-change-transform ${
                  isDraggingUI
                    ? "cursor-grabbing"
                    : isCenter
                      ? "cursor-zoom-in"
                      : "cursor-pointer"
                }`}
              >
                <WindowChrome
                  windowName={project.title}
                  focused={isCenter ? focused : false}
                  onFocus={onFocus}
                  onMaximize={isCenter ? () => setLightboxOpen(true) : undefined}
                  title={isCenter ? undefined : project.titleBarLabel}
                  centerSlot={
                    isCenter ? (
                      <div className="flex min-w-0 items-center gap-2">
                        <div className="hidden shrink-0 items-center gap-1.5 pl-1 sm:flex">
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-px bg-[#0F172A]/10"
                          />
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#1D4ED8]/12 text-[#1D4ED8]">
                            <Layers className="h-3 w-3" strokeWidth={2.4} />
                          </span>
                          <span className="text-xs font-semibold tracking-tight text-[#0F172A]">
                            Katalog Projek
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-0.5 h-3.5 w-px bg-[#0F172A]/10"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <BrowserTabBar
                            projects={projects}
                            activeIndex={activeIndex}
                            onSelect={(nextIdx) => {
                              onFocus?.();
                              selectProject(nextIdx);
                            }}
                            layoutPrefix="desktop-browser"
                          />
                        </div>
                      </div>
                    ) : undefined
                  }
                  rightSlot={
                    isCenter ? (
                      <span className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                        {activeProject.indexLabel} / 0{projects.length}
                      </span>
                    ) : (
                      <span className="whitespace-nowrap font-mono text-[10px] font-bold text-[#64748B]">
                        {project.indexLabel} · {getTabLabel(project.dockLabel)}
                      </span>
                    )
                  }
                  toolbarSlot={
                    isCenter ? (
                      <div
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white/85 px-2.5 py-1 font-mono text-[11px] text-[#475569] ring-1 ring-[#0F172A]/[0.06]">
                          <WindowIcon type={project.windowType} />
                          <span className="truncate">{project.titleBarLabel}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={`Perbesar screenshot ${project.title}`}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#E2E8F0]/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0F172A] transition-colors hover:bg-[#CBD5E1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span>Perbesar</span>
                        </button>
                      </div>
                    ) : undefined
                  }
                  progressSlot={
                    isCenter ? (
                      <div
                        aria-hidden="true"
                        className="h-[2px] w-full overflow-hidden bg-[#0F172A]/[0.04]"
                      >
                        {isAutoSlideActive && (
                          <motion.div
                            key={`auto-progress-${activeIndex}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 5, ease: "linear" }}
                            className="h-full w-full origin-left bg-[#1D4ED8]/65"
                          />
                        )}
                      </div>
                    ) : undefined
                  }
                  bodyClassName="p-2.5 pt-2"
                >
                  {/* Pure Unobstructed 16:10 Screenshot Area */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#CBD5E1]/80 bg-slate-100">
                    <ScreenshotSurface
                      project={project}
                      slideIndex={isCenter ? slideIndex : 0}
                      isPriority={isCenter && slideIndex === 0}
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
                </WindowChrome>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Single-Card Draggable Screenshot Stage */}
      <motion.div
        key={activeProject.id}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={handleMobileDragEnd}
        className="mx-auto w-full max-w-[840px] lg:hidden"
      >
        <WindowChrome
          windowName={activeProject.title}
          focused={focused}
          onFocus={onFocus}
          onMaximize={() => setLightboxOpen(true)}
          centerSlot={
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1D4ED8]/12 text-[#1D4ED8]">
                <Layers className="h-3 w-3" strokeWidth={2.4} />
              </span>
              <span className="hidden shrink-0 text-[11px] font-semibold tracking-tight text-[#0F172A] sm:inline">
                Katalog Projek
              </span>
              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px shrink-0 bg-[#0F172A]/10 sm:inline-block"
              />
              <div className="min-w-0 flex-1">
                <BrowserTabBar
                  projects={projects}
                  activeIndex={activeIndex}
                  onSelect={(nextIdx) => {
                    onFocus?.();
                    selectProject(nextIdx);
                  }}
                  layoutPrefix="mobile-browser"
                />
              </div>
            </div>
          }
          rightSlot={
            <span className="font-mono text-[11px] font-bold text-[#1D4ED8]">
              {activeProject.indexLabel} / 0{projects.length}
            </span>
          }
          toolbarSlot={
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white/85 px-2.5 py-1 font-mono text-[11px] text-[#475569] ring-1 ring-[#0F172A]/[0.06]">
                <WindowIcon type={activeProject.windowType} />
                <span className="truncate">{activeProject.titleBarLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Perbesar screenshot ${activeProject.title}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-[#E2E8F0]/85 px-3 py-2 font-mono text-[11px] font-semibold text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-[10px]"
              >
                <Maximize2 className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                <span>Perbesar</span>
              </button>
            </div>
          }
          progressSlot={
            <div
              aria-hidden="true"
              className="h-[2px] w-full overflow-hidden bg-[#0F172A]/[0.04]"
            >
              {isAutoSlideActive && (
                <motion.div
                  key={`mobile-auto-progress-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5, ease: "linear" }}
                  className="h-full w-full origin-left bg-[#1D4ED8]/65"
                />
              )}
            </div>
          }
          bodyClassName="p-2.5 pt-2"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#CBD5E1]/80 bg-slate-100">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Buka preview layar penuh ${activeProject.title}`}
              className="h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
            >
              <ScreenshotSurface
                project={activeProject}
                slideIndex={slideIndex}
                isPriority={slideIndex === 0}
              />
            </button>

            {activeProject.screenshots.length > 1 && (
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-[#0F172A]/85 px-2 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Screenshot sebelumnya"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span>
                  0{slideIndex + 1} / 0{activeProject.screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Screenshot berikutnya"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full hover:text-[#93C5FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </WindowChrome>
      </motion.div>

      {/* Dedicated Stable Info Bar Below Stage (Zero Drag Conflict) */}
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
              <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                Projek {activeProject.indexLabel} dari 0{projects.length} ·{" "}
                {activeProject.category}
              </p>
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

      {/* One-line Stage Hint */}
      <p className="text-center font-mono text-[11px] text-slate-600">
        Klik kartu samping, tab di atas, atau geser
      </p>

      <ScreenshotLightbox
        project={lightboxOpen ? activeProject : null}
        slideIndex={slideIndex}
        onClose={() => setLightboxOpen(false)}
        onStepSlide={stepSlide}
      />
    </section>
  );
}
