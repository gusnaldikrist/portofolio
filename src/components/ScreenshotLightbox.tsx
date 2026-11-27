"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onStepSlide(-1);
      } else if (e.key === "ArrowRight") {
        onStepSlide(1);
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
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
                      <p className="truncate text-xs text-[#475569]">
                        {currentShot.caption}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Tutup preview"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E2E8F0] text-[#0F172A] transition-colors hover:bg-[#CBD5E1] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Full-Scale Image Container */}
                  <div className="relative flex aspect-[16/10] max-h-[72dvh] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
                    {!hasFailed ? (
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={currentShot.src}
                          src={currentShot.src}
                          alt={currentShot.alt}
                          initial={{ opacity: 0.4, scale: 0.99 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.4 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
                        <p className="mt-1 font-mono text-xs text-[#64748B]">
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
                          className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A]/75 text-white transition-colors hover:bg-[#0F172A] cursor-pointer"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onStepSlide(1)}
                          aria-label="Screenshot berikutnya"
                          className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A]/75 text-white transition-colors hover:bg-[#0F172A] cursor-pointer"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Footer Info */}
                  <div className="flex items-center justify-between px-1 font-mono text-[11px] text-[#475569]">
                    <span>
                      Tekan{" "}
                      <kbd className="rounded bg-[#E2E8F0] px-1.5 py-0.5 text-[#0F172A]">
                        Esc
                      </kbd>{" "}
                      untuk menutup
                    </span>
                    {hasMultiple && (
                      <span>
                        Slide 0{slideIndex + 1} / 0{project.screenshots.length}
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
