"use client";

import { useEffect, useState } from "react";
import { Menu, Search, Terminal, X } from "lucide-react";

export type SectionId = "profil" | "projek" | "publikasi-jejak";

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: "profil", label: "Profil" },
  { id: "projek", label: "Projek" },
  { id: "publikasi-jejak", label: "Publikasi & Jejak" },
];

interface TopMenuBarProps {
  onSectionSelect: (id: SectionId) => void;
  onOpenCommandPalette: () => void;
}

export function TopMenuBar({
  onSectionSelect,
  onOpenCommandPalette,
}: TopMenuBarProps) {
  const [active, setActive] = useState<SectionId>("profil");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wibTime, setWibTime] = useState<string | null>(null);

  // Scroll-spy across main sections
  useEffect(() => {
    const elements = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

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
        rootMargin: "-15% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Client-only live WIB clock (prevents SSR hydration mismatch)
  useEffect(() => {
    const formatWib = () => {
      const formatted = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Jakarta",
      }).format(new Date());
      setWibTime(`${formatted.replace(".", ":")} WIB`);
    };

    formatWib();
    const timer = window.setInterval(formatWib, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLinkClick = (id: SectionId) => {
    setActive(id);
    setMobileMenuOpen(false);
    onSectionSelect(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-11 border-b border-slate-200/80 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-8">
        {/* Left: OS Brand + Flat Nav Links */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick("profil")}
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-80 cursor-pointer"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-900 text-white">
              <Terminal className="h-3 w-3" strokeWidth={2.4} />
            </span>
            <span>gusnaldi.os</span>
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-blue-50 font-medium text-blue-600"
                      : "font-medium text-slate-600 hover:bg-slate-100/70 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Command Palette Trigger + Status/Clock + Mobile Menu */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Buka Command Palette (⌘K / Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-md border border-slate-200/60 bg-slate-100/80 px-2.5 py-1 text-xs text-slate-500 transition-colors hover:bg-slate-200/80 hover:text-slate-700 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden sm:inline">Cari...</span>
            <kbd className="hidden rounded border border-slate-200/80 bg-white/80 px-1 py-0.5 font-mono text-[10px] font-medium leading-none text-slate-500 sm:inline">
              ⌘K
            </kbd>
          </button>

          {/* Desktop Status & Live WIB Time */}
          <div className="hidden items-center gap-2.5 border-l border-slate-200/80 pl-2.5 font-mono text-[11px] text-slate-600 md:flex">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              />
              <span>Available</span>
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>Garut, ID</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="tabular-nums text-slate-500">
              {wibTime ?? "--:-- WIB"}
            </span>
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200/70 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Lightweight Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="border-b border-slate-200/80 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-blue-50 font-semibold text-blue-600"
                      : "font-medium text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
