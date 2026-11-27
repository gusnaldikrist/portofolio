import { DesktopStage } from "@/components/DesktopStage";
import { ResearchAndTrackRecord } from "@/components/ResearchAndTrackRecord";
import { Footer } from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1360px] flex-col gap-6 px-4 pt-5 pb-24 sm:px-8 sm:pt-6 sm:pb-28">
      <DesktopStage
        profile={portfolioData.profile}
        projects={portfolioData.projects}
      />

      <ResearchAndTrackRecord
        publications={portfolioData.publications}
        experiences={portfolioData.experiences}
        credentials={portfolioData.credentials}
        scholarUrl={portfolioData.profile.links.scholar}
      />

      <Footer profile={portfolioData.profile} />
    </main>
  );
}
