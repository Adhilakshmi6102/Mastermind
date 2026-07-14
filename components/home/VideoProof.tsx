import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { VideoThumbnail } from "@/components/results/VideoThumbnail";
import { testimonials } from "@/data/testimonials";

export function VideoProof() {
  const [primary, ...supporting] = testimonials;

  return (
    <section className="border-t border-white/5 bg-ink">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Video Proof"
          title="Hear it from the people who lived it."
          description="Featured and supporting testimonials from GOAT Mastermind members."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <VideoThumbnail testimonial={primary} primary />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {supporting.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <VideoThumbnail testimonial={t} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <Button href="/results" variant="outline" size="lg">
              View All Results
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
