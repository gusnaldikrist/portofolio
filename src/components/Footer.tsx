import type { ProfileInfo } from "@/data/portfolio";

interface FooterProps {
  profile: ProfileInfo;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="mt-4 flex items-center justify-center border-t border-[#CBD5E1]/70 px-1 pt-5 pb-4 text-center font-mono text-[11px] text-slate-600">
      <p>© 2026 {profile.name}</p>
    </footer>
  );
}
