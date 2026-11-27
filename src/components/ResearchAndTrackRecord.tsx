import { ArrowUpRight } from "lucide-react";
import { GlassPanel } from "@/components/GlassPanel";
import type {
  CredentialItem,
  ExperienceItem,
  ProfileInfo,
  PublicationItem,
} from "@/data/portfolio";

interface ResearchAndTrackRecordProps {
  publications: PublicationItem[];
  experiences: ExperienceItem[];
  credentials: CredentialItem[];
  scholarUrl: ProfileInfo["links"]["scholar"];
}

export function ResearchAndTrackRecord({
  publications,
  experiences,
  credentials,
  scholarUrl,
}: ResearchAndTrackRecordProps) {
  const [primaryExp, internExp] = experiences;

  return (
    <section
      aria-label="Publikasi Ilmiah dan Rekam Jejak"
      className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2 lg:items-stretch"
    >
      {/* Left Panel: Publikasi Ilmiah (Equal Height) */}
      <GlassPanel
        variant="default"
        className="flex h-full flex-col justify-between gap-5 rounded-3xl p-6 sm:p-7"
      >
        <div id="publikasi" className="flex flex-col gap-4 scroll-mt-24">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#D97706]"
              />
              <h2 className="text-lg font-bold tracking-tight text-[#0F172A]">
                Publikasi Ilmiah
              </h2>
              <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                {publications.length} Artikel
              </span>
            </div>
            <span className="hidden font-mono text-[11px] text-[#64748B] sm:inline">
              Bibliometrik &amp; AI
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {publications.map((pub) => (
              <a
                key={pub.id}
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5 rounded-2xl border border-[#CBD5E1]/70 bg-white/75 p-4 transition-all hover:border-[#1D4ED8]/40 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                      {pub.indexBadge}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#475569]">
                      {pub.venue}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    {pub.year}
                  </span>
                </div>

                <h3 className="text-sm font-bold leading-snug text-[#0F172A] group-hover:text-[#1D4ED8]">
                  {pub.title}
                </h3>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <p className="line-clamp-1 text-xs text-[#475569]">
                    {pub.summary}
                  </p>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#CBD5E1]/60 pt-3.5 text-xs">
          <span className="font-mono text-[11px] text-[#64748B]">
            Penulis Pertama · Terindeks Resmi
          </span>
          <a
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1D4ED8] hover:underline"
          >
            <span>Lihat Semua di Google Scholar</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </GlassPanel>

      {/* Right Panel: Rekam Jejak & Kredensial (Equal Height) */}
      <GlassPanel
        variant="default"
        className="flex h-full flex-col justify-between gap-5 rounded-3xl p-6 sm:p-7"
      >
        <div id="rekam-jejak" className="flex flex-col gap-4 scroll-mt-24">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#1D4ED8]"
              />
              <h2 className="text-lg font-bold tracking-tight text-[#0F172A]">
                Rekam Jejak &amp; Kredensial
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#64748B]">
              {primaryExp.period}
            </span>
          </div>

          {/* Primary Experience */}
          <div className="rounded-2xl border border-[#CBD5E1]/70 bg-white/75 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  {primaryExp.role}
                </h3>
                <p className="text-xs font-medium text-[#475569]">
                  {primaryExp.organization}
                </p>
              </div>
              <span className="rounded-md bg-[#DBEAFE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
                Aktif
              </span>
            </div>

            <ul className="mt-3 flex flex-col gap-2 text-xs leading-relaxed text-[#334155]">
              {primaryExp.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#1D4ED8]">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Internship Note */}
          {internExp && (
            <div className="flex flex-col justify-between gap-1 rounded-xl border border-[#CBD5E1]/60 bg-white/55 px-4 py-2.5 sm:flex-row sm:items-center">
              <span className="text-xs font-semibold text-[#0F172A]">
                {internExp.role} · {internExp.organization}
              </span>
              <span className="font-mono text-[11px] text-[#64748B]">
                {internExp.period}
              </span>
            </div>
          )}
        </div>

        {/* Bottom-Aligned Verified Credential Chips */}
        <div className="flex flex-col gap-2.5 border-t border-[#CBD5E1]/60 pt-3.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            Kredensial Terverifikasi
          </span>
          <div className="flex flex-wrap gap-2">
            {credentials.map((cred) => (
              <span
                key={cred.id}
                title={
                  cred.detail
                    ? `${cred.title} (${cred.issuer}) — ${cred.detail}`
                    : `${cred.title} (${cred.issuer}, ${cred.period})`
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1]/80 bg-white/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[#0F172A]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                <span>{cred.title}</span>
                <span className="text-[#64748B]">· {cred.badge}</span>
              </span>
            ))}
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}
