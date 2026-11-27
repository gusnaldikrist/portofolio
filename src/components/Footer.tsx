import type { ProfileInfo } from "@/data/portfolio";

interface FooterProps {
  profile: ProfileInfo;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="mt-2 flex flex-col items-center justify-between gap-2 border-t border-[#CBD5E1]/70 px-1 pt-5 pb-4 font-mono text-[11px] text-[#475569] sm:flex-row">
      <p>
        {profile.location} ·{" "}
        <a
          href={`mailto:${profile.email}`}
          className="text-[#0F172A] hover:text-[#1D4ED8] hover:underline"
        >
          {profile.email}
        </a>
      </p>
      <p>© 2026 {profile.name} · Spatial Library OS</p>
    </footer>
  );
}
