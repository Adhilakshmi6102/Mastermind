import { HeroSection } from "@/components/home/HeroSection";
import { AuthorityProblem } from "@/components/home/AuthorityProblem";
import { TransformationJourney } from "@/components/home/TransformationJourney";
import { AuthoritySystem } from "@/components/home/AuthoritySystem";
import { ResultsPreview } from "@/components/home/ResultsPreview";
import { MentorIntro } from "@/components/home/MentorIntro";
import { MastermindPreview } from "@/components/home/MastermindPreview";
import { OfferStack } from "@/components/home/OfferStack";
import { BonusSection } from "@/components/home/BonusSection";
import { VideoProof } from "@/components/home/VideoProof";
import { ApplicationCTA } from "@/components/home/ApplicationCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AuthorityProblem />
      <TransformationJourney />
      <AuthoritySystem />
      <ResultsPreview />
      <MentorIntro />
      <MastermindPreview />
      <OfferStack />
      <BonusSection />
      <VideoProof />
      <ApplicationCTA />
    </>
  );
}
