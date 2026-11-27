import { HeroSection } from "@/components/HeroSection";
import { ProjectStage } from "@/components/ProjectStage";
import { ResearchAndTrackRecord } from "@/components/ResearchAndTrackRecord";
import { Footer } from "@/components/Footer";
import { BottomDock } from "@/components/BottomDock";
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return (
    <>
      <main className="mx-auto flex min-h-dvh max-w-[1360px] flex-col gap-6 px-4 pt-6 pb-24 sm:px-8 sm:pt-8 sm:pb-28">
        <HeroSection profile={portfolioData.profile} />

        <ProjectStage projects={portfolioData.projects} />

        <ResearchAndTrackRecord
          publications={portfolioData.publications}
          experiences={portfolioData.experiences}
          credentials={portfolioData.credentials}
          scholarUrl={portfolioData.profile.links.scholar}
        />

        <Footer profile={portfolioData.profile} />
      </main>

      <BottomDock />
    </>
  );
}
