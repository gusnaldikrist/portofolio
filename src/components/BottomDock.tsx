"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { BookOpen, Briefcase, Layers, User } from "lucide-react";

interface DockItem {
  id: SectionId;
  label: string;
  ariaLabel: string;
  icon: ReactNode;
  gradient: string;
}

const NAV_ITEMS = [
  {
    id: "profil",
    label: "Profil",
    ariaLabel: "Profil",
    icon: <User className="h-[18px] w-[18px]" strokeWidth={2.1} />,
    gradient: "from-[#475569] to-[#1E293B]",
  },
  {
    id: "projek",
    label: "Projek",
    ariaLabel: "Projek",
    icon: <Layers className="h-[18px] w-[18px]" strokeWidth={2.1} />,
    gradient: "from-[#3B82F6] to-[#1D4ED8]",
  },
  {
    id: "publikasi",
    label: "Publikasi",
    ariaLabel: "Publikasi",
    icon: <BookOpen className="h-[18px] w-[18px]" strokeWidth={2.1} />,
    gradient: "from-[#F59E0B] to-[#D97706]",
  },
  {
    id: "rekam-jejak",
    label: "Jejak",
    ariaLabel: "Rekam Jejak",
    icon: <Briefcase className="h-[18px] w-[18px]" strokeWidth={2.1} />,
    gradient: "from-[#10B981] to-[#059669]",
  },
] as const;

type SectionId = "profil" | "projek" | "publikasi" | "rekam-jejak";

const SLOT_W = 62;
const TILE = 38;
const ROW_H = 58;
const GAP = 8;
const PAD_X = 12;
const PAD_Y = 9;
const MAX_SCALE = 1.38;
const SPREAD = 68;

interface BottomDockProps {
  onSectionSelect?: (id: SectionId) => void;
}

export function BottomDock({ onSectionSelect }: BottomDockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null);
  const [active, setActive] = useState<SectionId>("profil");
  const [bouncing, setBouncing] = useState<string | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const items: readonly DockItem[] = NAV_ITEMS;
  const pitch = SLOT_W + GAP;
  const rowWidth = items.length * SLOT_W + (items.length - 1) * GAP;
  const centers = items.map((_, i) => i * pitch + SLOT_W / 2);

  const scales = items.map((_, i) => {
    if (mouseX === null || reduceMotion) return 1;
    const distance = mouseX - centers[i];
    return (
      1 +
      (MAX_SCALE - 1) * Math.exp(-(distance * distance) / (2 * SPREAD * SPREAD))
    );
  });

  const extra = scales.map((s) => (s - 1) * TILE);
  const totalExtra = extra.reduce((sum, e) => sum + e, 0);
  const shifts = extra.map((_, i) => {
    const before = extra.slice(0, i).reduce((sum, e) => sum + e, 0);
    return before + extra[i] / 2 - totalExtra / 2;
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const row = rowRef.current;
    if (!row) return;
    setMouseX(e.clientX - row.getBoundingClientRect().left);
  };

  const handleMouseLeave = () => setMouseX(null);

  const handleSelect = (id: SectionId) => {
    setActive(id);
    onSectionSelect?.(id);
    if (!reduceMotion) setBouncing(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <style>{`
        @keyframes dock-bounce {
          0%, 100% { transform: translateY(0); }
          30% { transform: translateY(-14px); }
          55% { transform: translateY(0); }
          75% { transform: translateY(-6px); }
        }
        .dock-bounce { animation: dock-bounce 0.6s cubic-bezier(0.3, 0, 0.3, 1); }

        @media (prefers-reduced-motion: reduce) {
          .dock-bounce { animation: none; }
        }
      `}</style>

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center">
        <div
          className="pointer-events-auto px-4 pb-1 pt-4"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <nav aria-label="Navigasi dock utama" className="relative">
            {/* Dark Frosted Glass Capsule */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 rounded-[22px] border border-white/15 bg-[#0F172A]/88 shadow-[0_20px_48px_rgba(15,23,42,0.38),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl backdrop-saturate-150 transition-[width] duration-200 ease-out"
              style={{
                width: rowWidth + PAD_X * 2 + totalExtra,
                top: -PAD_Y,
                bottom: -PAD_Y,
              }}
            >
              <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>

            <ul
              ref={rowRef}
              className="relative flex"
              style={{ width: rowWidth, height: ROW_H, gap: GAP }}
            >
              {items.map((item, i) => {
                const scale = scales[i];
                const isActive = active === item.id;

                return (
                  <li
                    key={item.id}
                    className="relative"
                    style={{ width: SLOT_W, height: ROW_H }}
                  >
                    <div
                      className="absolute inset-0 transition-transform duration-200 ease-out"
                      style={{ transform: `translateX(${shifts[i]}px)` }}
                    >
                      <button
                        type="button"
                        aria-label={item.ariaLabel}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => handleSelect(item.id)}
                        onFocus={() => setMouseX(centers[i])}
                        onBlur={() => setMouseX(null)}
                        className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-end gap-1.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                      >
                        {/* Scaled Icon Tile */}
                        <span
                          className="origin-bottom transition-transform duration-200 ease-out"
                          style={{
                            width: TILE,
                            height: TILE,
                            transform: `scale(${scale})`,
                          }}
                        >
                          <span
                            className={[
                              "relative flex h-full w-full items-center justify-center rounded-[12px] bg-gradient-to-br text-white shadow-md shadow-black/30 ring-1 ring-inset",
                              isActive
                                ? "ring-white/60 shadow-[#38BDF8]/25"
                                : "ring-white/25",
                              item.gradient,
                              bouncing === item.id ? "dock-bounce" : "",
                            ].join(" ")}
                            onAnimationEnd={() => setBouncing(null)}
                          >
                            {item.icon}
                            <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[12px] bg-gradient-to-b from-white/30 to-transparent" />
                          </span>
                        </span>

                        {/* Permanent Label */}
                        <span
                          className={[
                            "text-[10.5px] leading-none tracking-wide transition-colors duration-150",
                            isActive
                              ? "font-semibold text-white"
                              : "font-medium text-slate-300/85 group-hover:text-white",
                          ].join(" ")}
                        >
                          {item.label}
                        </span>
                      </button>

                      {/* Active Indicator Pill */}
                      <span
                        aria-hidden="true"
                        className={[
                          "absolute left-1/2 h-1 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_rgba(56,189,248,0.8)] transition-all duration-300",
                          isActive ? "w-4 opacity-100" : "w-1 opacity-0",
                        ].join(" ")}
                        style={{ bottom: -PAD_Y + 2 }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
