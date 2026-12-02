import { ArrowUpRight, BookOpen, Briefcase } from "lucide-react";
import { WindowChrome } from "@/components/WindowChrome";
import type {
  CredentialItem,
  ExperienceItem,
  PortfolioData,
  ProfileInfo,
  PublicationItem,
} from "@/data/portfolio";

interface ResearchAndTrackRecordProps {
  publications: PublicationItem[];
  experiences: ExperienceItem[];
  education: PortfolioData["education"];
  credentials: CredentialItem[];
  scholarUrl: ProfileInfo["links"]["scholar"];
}

const EMPHASIZED_PHRASES = [
  "SUAKA (447 karya ilmiah)",
  "947 judul (2.615 eksemplar)",
  "OPAC SLiMS 9 Bulian",
  "166 arsip CD",
  "803 metadata skripsi",
  "skrip Python & spreadsheet terstruktur",
  "direktori jurnal SINTA",
  "Turnitin",
  "Mendeley",
  "VOSviewer",
  "803 skripsi",
  "Jurnal Ilmu Perpustakaan (2025)",
  "SOP perpustakaan",
] as const;

function renderHighlightedText(text: string) {
  const escaped = EMPHASIZED_PHRASES.map((phrase) =>
    phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    const isKeyMetric = (EMPHASIZED_PHRASES as readonly string[]).includes(part);
    return isKeyMetric ? (
      <strong key={idx} className="font-semibold text-slate-800">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    );
  });
}

export function ResearchAndTrackRecord({
  publications,
  experiences,
  education,
  credentials,
  scholarUrl,
}: ResearchAndTrackRecordProps) {
  const [primaryExp, internExp] = experiences;
  const trainingCredentials = credentials.filter((c) => c.id !== "cred-undip");

  return (
    <section
      id="publikasi-jejak"
      aria-label="Publikasi Ilmiah dan Rekam Jejak"
      className="mt-10 grid w-full scroll-mt-16 grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-2 lg:items-stretch"
    >
      {/* Left Window: Publikasi Ilmiah */}
      <WindowChrome
        windowName="Publikasi Ilmiah"
        collapsible
        alwaysColorLights
        focused={false}
        className="flex h-full flex-col"
        bodyClassName="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6"
        title={
          <div className="flex items-center gap-2 pl-1">
            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[#0F172A]/10"
            />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#FEF3C7] text-[#B45309]">
              <BookOpen className="h-3 w-3" strokeWidth={2.4} />
            </span>
            <h2 className="text-[13px] font-bold tracking-tight text-[#0F172A] sm:text-sm">
              Publikasi Ilmiah
            </h2>
            <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
              {publications.length} Artikel
            </span>
          </div>
        }
        rightSlot={
          <span className="hidden font-mono text-[10px] font-medium text-slate-600 sm:inline">
            Bibliometrik &amp; AI
          </span>
        }
      >
        <div className="flex flex-col gap-3">
          {publications.map((pub) => (
            <a
              key={pub.id}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 rounded-2xl border border-[#CBD5E1]/70 bg-white/75 p-4 transition-all hover:border-[#1D4ED8]/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#B45309]">
                    {pub.indexBadge}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#475569]">
                    {pub.venue}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-600">
                  {pub.year}
                </span>
              </div>

              <h3 className="text-[15px] font-bold leading-snug text-[#0F172A] group-hover:text-[#1D4ED8] sm:text-base">
                {pub.title}
              </h3>

              <div className="flex items-start justify-between gap-2">
                <p className="line-clamp-2 text-sm leading-relaxed text-[#475569]">
                  {pub.summary}
                </p>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" aria-hidden="true" />
              </div>

              {pub.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {pub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
          <span className="font-mono text-[11px] text-slate-600">
            Penulis Pertama · Terindeks Resmi
          </span>
          <a
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md font-mono text-[11px] font-semibold text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-1"
          >
            <span>Lihat Semua di Google Scholar</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </WindowChrome>

      {/* Right Window: Rekam Jejak & Kredensial */}
      <WindowChrome
        windowName="Rekam Jejak & Kredensial"
        collapsible
        alwaysColorLights
        focused={false}
        className="flex h-full flex-col"
        bodyClassName="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6"
        title={
          <div className="flex items-center gap-2 pl-1">
            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[#0F172A]/10"
            />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#DBEAFE] text-[#1D4ED8]">
              <Briefcase className="h-3 w-3" strokeWidth={2.4} />
            </span>
            <h2 className="text-[13px] font-bold tracking-tight text-[#0F172A] sm:text-sm">
              Rekam Jejak &amp; Kredensial
            </h2>
          </div>
        }
      >
        <div className="flex flex-col gap-3.5">
          {/* Primary Experience */}
          <div className="rounded-2xl border border-[#CBD5E1]/70 bg-white/75 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-bold text-[#0F172A] sm:text-base">
                  {primaryExp.role}
                </h3>
                <p className="text-sm font-medium text-[#475569] sm:text-[13px]">
                  {primaryExp.organization}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-600">
                  {primaryExp.period}
                </span>
                <span className="rounded-md bg-[#DBEAFE] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1D4ED8]">
                  Aktif
                </span>
              </div>
            </div>

            <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-[#334155]">
              {primaryExp.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#1D4ED8]">
                    •
                  </span>
                  <span>{renderHighlightedText(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Internship Note */}
          {internExp && (
            <div className="flex flex-col justify-between gap-1 rounded-xl border border-[#CBD5E1]/60 bg-white/55 px-4 py-3 sm:flex-row sm:items-center">
              <span className="text-sm font-semibold text-[#0F172A] sm:text-[13px]">
                {internExp.role} · {internExp.organization}
              </span>
              <span className="font-mono text-xs text-slate-600">
                {internExp.period}
              </span>
            </div>
          )}
        </div>

        {/* Bottom-Aligned Education + Training & Credentials */}
        <div className="flex flex-col gap-3.5 border-t border-slate-100 pt-3.5">
          {/* Formal Education Block */}
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              Pendidikan
            </span>
            <div className="flex flex-col gap-2 rounded-xl border border-[#CBD5E1]/70 bg-white/80 px-3.5 py-2.5">
              <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white p-1">
                    <img
                      src="/images/undip-logo.png"
                      alt="Logo Universitas Diponegoro"
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">
                      {education.degree}
                    </p>
                    <p className="text-xs text-[#475569]">
                      {education.institution} · {education.period}
                    </p>
                  </div>
                </div>
                <span className="w-fit rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                  {education.gpa.replace("/4.00", "")}
                </span>
              </div>
              <p className="border-t border-slate-100 pt-1.5 text-sm leading-relaxed text-[#475569] sm:text-xs">
                <span className="font-semibold text-[#334155]">Skripsi:</span>{" "}
                {education.thesis}
              </p>
            </div>
          </div>

          {/* Training & Credentials Pills */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              Pelatihan &amp; Kredensial
            </span>
            <div className="flex flex-wrap gap-2">
              {trainingCredentials.map((cred) => (
                <span
                  key={cred.id}
                  title={
                    cred.detail
                      ? `${cred.title} (${cred.issuer}) — ${cred.detail}`
                      : `${cred.title} (${cred.issuer}, ${cred.period})`
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1]/80 bg-white/80 px-2.5 py-1 font-mono text-xs font-medium text-[#0F172A]"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                  <span>{cred.title}</span>
                  <span className="text-slate-600">· {cred.badge}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </WindowChrome>
    </section>
  );
}
