import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { CaseStudyDetail } from "@/components/results/CaseStudyDetail";
import { VideoThumbnail } from "@/components/results/VideoThumbnail";
import { ApplicationCTA } from "@/components/home/ApplicationCTA";
import { successStories } from "@/data/success-stories";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Verified GOAT Mastermind results — entrepreneurs and creators who built real authority. Case studies and video testimonials.",
  alternates: { canonical: "/results" },
  openGraph: {
    title: "GOAT Mastermind — Success Stories",
    description:
      "Verified results from entrepreneurs and creators who implemented the GOAT framework.",
    url: "/results",
  },
};

export default function ResultsPage() {
  return (
    <>
      <section className="border-b border-white/5">
        <Container className="py-20 sm:py-28">
          <Reveal>
            <div className="mb-6 flex justify-center">
              <Badge>Results</Badge>
            </div>
            <SectionHeading
              align="center"
              as="h1"
              title="Real results, real influence."
              description="A growing archive of verified GOAT Mastermind outcomes. Metrics shown are confirmed public data — full case study narratives are added as GOAT-verified copy is supplied."
            />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-white/5 bg-ink">
        <Container className="py-20 sm:py-28">
          <div className="space-y-6">
            {successStories.map((story) => (
              <CaseStudyDetail key={story.slug} story={story} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/5">
        <Container className="py-20 sm:py-28">
          <Reveal>
            <SectionHeading
              align="center"
              title="Hear it from the people who lived it."
              description="Video testimonials from GOAT Mastermind members and alumni."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.04}>
                <VideoThumbnail testimonial={t} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ApplicationCTA />
    </>
  );
}
