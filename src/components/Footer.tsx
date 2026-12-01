import type { ProfileInfo } from "@/data/portfolio";

interface FooterProps {
  profile: ProfileInfo;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="mt-4 flex flex-col items-center justify-between gap-2.5 border-t border-[#CBD5E1]/70 px-1 pt-5 pb-4 font-mono text-[11px] text-[#475569] sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
        <a
          href={`mailto:${profile.email}`}
          className="font-medium text-[#0F172A] hover:text-[#1D4ED8] hover:underline"
        >
          {profile.email}
        </a>
        <span aria-hidden="true" className="text-[#CBD5E1]">
          ·
        </span>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#0F172A] hover:underline"
        >
          GitHub
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#0F172A] hover:underline"
        >
          LinkedIn
        </a>
        <a
          href={profile.links.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#0F172A] hover:underline"
        >
          Scholar
        </a>
      </div>
      <p>© 2026 {profile.name} · gusnaldi.os</p>
    </footer>
  );
}
