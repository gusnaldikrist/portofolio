"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ScreenshotLightboxProps {
  project: ProjectItem | null;
  slideIndex: number;
  onClose: () => void;
  onStepSlide: (delta: number) => void;
}

export function ScreenshotLightbox({
  project,
  slideIndex,
  onClose,
  onStepSlide,
}: ScreenshotLightboxProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (project) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      window.setTimeout(() => closeButtonRef.current?.focus(), 10);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        onStepSlide(-1);
      } else if (e.key === "ArrowRight") {
        onStepSlide(1);
      } else if (e.key === "Tab" && dialogPanelRef.current) {
        const focusables = dialogPanelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose, onStepSlide]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ukuran penuh: ${project.title}`}
          onClick={onClose}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            ref={dialogPanelRef}
            onClick={(e) => e.stopPropagation()}
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 6 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 320, damping: 28 }
            }
            className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col gap-3 rounded-3xl border border-white/20 bg-[#F8FAFC] p-3 shadow-2xl sm:p-4"
          >
            {(() => {
              const currentShot =
                project.screenshots[slideIndex] ?? project.screenshots[0];
              const hasMultiple = project.screenshots.length > 1;
              const hasFailed = failedSrcs[currentShot.src];

              return (
                <>
                  {/* Header Bar */}
                  <div className="flex items-center justify-between gap-4 px-1">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        {project.indexLabel} · {project.title}
                      </p>
                      <p className="truncate text-xs text-slate-600">
                        {currentShot.caption}
                      </p>
                    </div>

                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={onClose}
                      aria-label="Tutup preview"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E2E8F0] text-[#0F172A] transition-colors hover:bg-[#CBD5E1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer sm:h-9 sm:w-9"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Full-Scale Image Container */}
                  <div className="relative flex aspect-[16/10] max-h-[72dvh] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#CBD5E1] bg-slate-100">
                    {!hasFailed ? (
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={currentShot.src}
                          src={currentShot.src}
                          alt={currentShot.alt}
                          width={1280}
                          height={800}
                          decoding="async"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0.4, scale: 0.99 }
                          }
                          animate={{ opacity: 1, scale: 1 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0.4 }
                          }
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.2,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          onError={() =>
                            setFailedSrcs((prev) => ({
                              ...prev,
                              [currentShot.src]: true,
                            }))
                          }
                          className="h-full w-full object-contain"
                        />
                      </AnimatePresence>
                    ) : (
                      <div className="flex flex-col items-center justify-center p-8 text-center">
                        <span className="rounded-full bg-[#DBEAFE] px-3 py-1 font-mono text-xs font-semibold text-[#1D4ED8]">
                          {project.title}
                        </span>
                        <p className="mt-3 text-sm font-medium text-[#0F172A]">
                          {currentShot.caption}
                        </p>
                        <p className="mt-1 font-mono text-xs text-slate-600">
                          File aset belum tersedia: {currentShot.src}
                        </p>
                      </div>
                    )}

                    {hasMultiple && (
                      <>
                        <button
                          type="button"
                          onClick={() => onStepSlide(-1)}
                          aria-label="Screenshot sebelumnya"
                          className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A]/80 text-white transition-colors hover:bg-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer"
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onStepSlide(1)}
                          aria-label="Screenshot berikutnya"
                          className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A]/80 text-white transition-colors hover:bg-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1 cursor-pointer"
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption + Slide Dots */}
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-600">
                    <span>{currentShot.caption}</span>
                    {hasMultiple && (
                      <span className="font-mono text-[11px] font-medium">
                        Slide {slideIndex + 1} / {project.screenshots.length} ·
                        Gunakan ← → atau Esc
                      </span>
                    )}
                  </div>
                </>
              );
            })()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
