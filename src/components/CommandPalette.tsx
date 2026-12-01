"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  FileDown,
  Layers,
  Search,
  User,
} from "lucide-react";
import type { ProfileInfo, ProjectItem } from "@/data/portfolio";

type SectionId = "profil" | "projek" | "publikasi-jejak";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileInfo;
  projects: ProjectItem[];
  onNavigateSection: (id: SectionId) => void;
  onSelectProject: (index: number) => void;
}

interface CommandAction {
  id: string;
  group: "Navigasi" | "Projek" | "Aksi Cepat";
  label: string;
  hint: string;
  keywords: string;
  icon: "user" | "layers" | "book" | "briefcase" | "pdf" | "copy" | "link";
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  profile,
  projects,
  onNavigateSection,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const actions = useMemo<CommandAction[]>(() => {
    const navItems: CommandAction[] = [
      {
        id: "nav-profil",
        group: "Navigasi",
        label: "Profil",
        hint: "Jendela A · Identitas & Bio",
        keywords: "profil hero bio tentang identitas",
        icon: "user",
        run: () => {
          onNavigateSection("profil");
          onClose();
        },
      },
      {
        id: "nav-projek",
        group: "Navigasi",
        label: "Katalog Projek",
        hint: "Jendela B · 5 Karya Utama",
        keywords: "projek project katalog etalase karya",
        icon: "layers",
        run: () => {
          onNavigateSection("projek");
          onClose();
        },
      },
      {
        id: "nav-publikasi-jejak",
        group: "Navigasi",
        label: "Publikasi & Jejak",
        hint: "3 Artikel Ilmiah, Karir & Kredensial",
        keywords: "publikasi riset jurnal artikel bibliometrik jejak rekam karir pengalaman pendidikan kredensial",
        icon: "book",
        run: () => {
          onNavigateSection("publikasi-jejak");
          onClose();
        },
      },
    ];

    const projectItems: CommandAction[] = projects.map((project, idx) => ({
      id: `project-${project.id}`,
      group: "Projek",
      label: project.dockLabel.replace(/^\d+\s+/, ""),
      hint: `${project.indexLabel} · ${project.category}`,
      keywords: `${project.title} ${project.category} ${project.summary} ${project.badge}`,
      icon: "layers",
      run: () => {
        onSelectProject(idx);
        onClose();
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: "action-cv",
        group: "Aksi Cepat",
        label: "Unduh CV Lengkap (PDF)",
        hint: "Buka PDF di tab baru",
        keywords: "cv resume pdf unduh download",
        icon: "pdf",
        run: () => {
          window.open(profile.cvPdfUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-email",
        group: "Aksi Cepat",
        label: `Salin Email (${profile.email})`,
        hint: copiedEmail ? "Tersalin ke clipboard!" : "Salin alamat email",
        keywords: "email kontak salin copy gmail",
        icon: "copy",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedEmail(true);
            window.setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 600);
          } catch {
            window.location.href = `mailto:${profile.email}`;
            onClose();
          }
        },
      },
      {
        id: "action-github",
        group: "Aksi Cepat",
        label: "Buka GitHub",
        hint: "github.com/gusnaldikrist",
        keywords: "github kode repository source",
        icon: "link",
        run: () => {
          window.open(profile.links.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-linkedin",
        group: "Aksi Cepat",
        label: "Buka LinkedIn",
        hint: "Profil profesional",
        keywords: "linkedin karir network",
        icon: "link",
        run: () => {
          window.open(profile.links.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-scholar",
        group: "Aksi Cepat",
        label: "Buka Google Scholar",
        hint: "Sitasi & publikasi",
        keywords: "google scholar riset sitasi jurnal",
        icon: "link",
        run: () => {
          window.open(profile.links.scholar, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...navItems, ...projectItems, ...quickActions];
  }, [copiedEmail, onClose, onNavigateSection, onSelectProject, profile, projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setCopiedEmail(false);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  if (!open) return null;

  const renderIcon = (icon: CommandAction["icon"]) => {
    if (icon === "user") return <User className="h-4 w-4" />;
    if (icon === "layers") return <Layers className="h-4 w-4" />;
    if (icon === "book") return <BookOpen className="h-4 w-4" />;
    if (icon === "briefcase") return <Briefcase className="h-4 w-4" />;
    if (icon === "pdf") return <FileDown className="h-4 w-4" />;
    if (icon === "copy") {
      return copiedEmail ? (
        <Check className="h-4 w-4 text-emerald-600" />
      ) : (
        <Copy className="h-4 w-4" />
      );
    }
    return <ArrowUpRight className="h-4 w-4" />;
  };

  let lastGroup: string | null = null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex items-start justify-center bg-slate-900/20 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Search Input */}
        <div className="flex items-center gap-2.5 border-b border-slate-200 px-3.5 py-3">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari section, projek, atau aksi..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="hidden rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 sm:inline-block">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[340px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">
              Tidak ada hasil yang cocok untuk &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              const isSelected = idx === selectedIndex;

              return (
                <div key={item.id}>
                  {showGroup && (
                    <div className="px-2.5 pb-1 pt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {item.group}
                    </div>
                  )}
                  <button
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`shrink-0 ${
                          isSelected ? "text-blue-600" : "text-slate-400"
                        }`}
                      >
                        {renderIcon(item.icon)}
                      </span>
                      <span className="truncate font-medium">{item.label}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-slate-400">
                      {item.hint}
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-3.5 py-2 font-mono text-[10px] text-slate-400">
          <span>↑↓ pilih · Enter buka</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
