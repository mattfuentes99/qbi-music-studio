import { useReveal } from "@/hooks/use-reveal";
import { StudioNav } from "@/components/music-studio/StudioNav";
import { StudioHero } from "@/components/music-studio/StudioHero";
import { StudioSchools } from "@/components/music-studio/StudioSchools";
import { StudioValue } from "@/components/music-studio/StudioValue";
import { StudioPackages } from "@/components/music-studio/StudioPackages";
import { StudioHowItWorks } from "@/components/music-studio/StudioHowItWorks";
import { StudioTeam } from "@/components/music-studio/StudioTeam";
import { StudioBeats } from "@/components/music-studio/StudioBeats";
import { StudioFAQ } from "@/components/music-studio/StudioFAQ";
import { StudioClosing } from "@/components/music-studio/StudioClosing";
import { BackToTop } from "@/components/music-studio/BackToTop";
import { StudioBookingProvider } from "@/components/music-studio/StudioBookingDialog";

const MusicStudio = () => {
  useReveal();

  return (
    <StudioBookingProvider>
    <div className="music-studio min-h-screen bg-background text-foreground">
      <StudioNav />
      <main>
        <StudioHero />
        <StudioSchools />
        <StudioValue />
        <StudioPackages />
        <StudioHowItWorks />
        <StudioTeam />
        <StudioBeats />
        <StudioFAQ />
        <StudioClosing />
      </main>
      <BackToTop />
    </div>
    </StudioBookingProvider>
  );
};

export default MusicStudio;
