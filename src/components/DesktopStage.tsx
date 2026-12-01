"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { HeroSection } from "@/components/HeroSection";
import { ProjectStage } from "@/components/ProjectStage";
import { TopMenuBar, type SectionId } from "@/components/TopMenuBar";
import { CommandPalette } from "@/components/CommandPalette";
import type { ProfileInfo, ProjectItem } from "@/data/portfolio";

interface DesktopStageProps {
  profile: ProfileInfo;
  projects: ProjectItem[];
}

/**
 * Coherent macOS desktop stage containing TopMenuBar, CommandPalette (⌘K),
 * Window A (Profil), Window B (Etalase), orchestrated entrance motion,
 * scroll-driven Hero depth recession, and focus-swap state.
 */
export function DesktopStage({ profile, projects }: DesktopStageProps) {
  const [focusedWindow, setFocusedWindow] = useState<"profil" | "etalase">(
    "etalase"
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [externalSelect, setExternalSelect] = useState<{
    index: number;
    nonce: number;
  } | null>(null);

  const heroScrollRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroScrollRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 20]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.7]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigateSection = useCallback(
    (id: SectionId) => {
      if (id === "profil") {
        setFocusedWindow("profil");
      } else if (id === "projek") {
        setFocusedWindow("etalase");
      }

      document.getElementById(id)?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [shouldReduceMotion]
  );

  const handleSelectProject = useCallback(
    (index: number) => {
      setFocusedWindow("etalase");
      setExternalSelect((prev) => ({
        index,
        nonce: (prev?.nonce ?? 0) + 1,
      }));
      document.getElementById("projek")?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [shouldReduceMotion]
  );

  return (
    <MotionConfig reducedMotion="user">
      <TopMenuBar
        onSectionSelect={handleNavigateSection}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        profile={profile}
        projects={projects}
        onNavigateSection={handleNavigateSection}
        onSelectProject={handleSelectProject}
      />

      <div className="flex w-full flex-col items-center gap-4 sm:gap-5">
        {/* Window A: Profil (recedes smoothly into desktop depth when scrolled up) */}
        <motion.div
          ref={heroScrollRef}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  scale: heroScale,
                  y: heroY,
                  opacity: heroOpacity,
                  transformOrigin: "center bottom",
                }
          }
          className={`relative w-full will-change-transform ${
            focusedWindow === "profil" ? "z-30" : "z-10"
          }`}
        >
          <HeroSection
            profile={profile}
            focused={focusedWindow === "profil"}
            onFocus={() => setFocusedWindow("profil")}
          />
        </motion.div>

        {/* Window B: Etalase (Active in front by default, clean spacing below Window A) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`relative w-full ${
            focusedWindow === "etalase" ? "z-20" : "z-10"
          }`}
        >
          <ProjectStage
            projects={projects}
            focused={focusedWindow === "etalase"}
            onFocus={() => setFocusedWindow("etalase")}
            externalSelect={externalSelect}
          />
        </motion.div>
      </div>
    </MotionConfig>
  );
}
