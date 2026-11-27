import { ArrowUpRight } from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import type { ProfileInfo } from "@/data/portfolio";

interface NavbarProps {
  profile: ProfileInfo;
  projectCount: number;
  publicationCount: number;
}

export function Navbar({
  profile,
  projectCount,
  publicationCount,
}: NavbarProps) {
  return (
    <header className="sticky top-4 z-30 w-full">
      <GlassPanel
        variant="dock"
        className="flex items-center justify-between gap-4 rounded-2xl px-4 py-2.5 sm:px-5"
      >
        <a
          href="#"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#0F172A]"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-[#1D4ED8]"
          />
          <span className="font-mono font-bold whitespace-nowrap">{profile.shortName}</span>
          <span className="hidden text-xs font-medium text-[#475569] lg:inline whitespace-nowrap">
            · Pustakawan &amp; Tech Enthusiast
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-6 whitespace-nowrap text-xs font-medium text-[#475569] sm:flex"
        >
          <a
            href="#projek"
            className="transition-colors hover:text-[#1D4ED8]"
          >
            Projek ({projectCount})
          </a>
          <a
            href="#publikasi"
            className="transition-colors hover:text-[#1D4ED8]"
          >
            Publikasi ({publicationCount})
          </a>
          <a
            href="#rekam-jejak"
            className="transition-colors hover:text-[#1D4ED8]"
          >
            Rekam Jejak
          </a>
        </nav>

        <a
          href={profile.cvPdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
        >
          <span>Unduh CV</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
        </a>
      </GlassPanel>
    </header>
  );
}
