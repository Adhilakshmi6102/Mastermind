import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CaseStudyCard } from "@/components/results/CaseStudyCard";
import { successStories } from "@/data/success-stories";

export function ResultsPreview() {
  const featured = successStories.slice(0, 4);

  return (
    <section className="border-t border-white/5">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Results"
          title="Real results, real influence."
          description="Entrepreneurs and creators who implemented the GOAT framework and built measurable authority."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((story, i) => (
            <Reveal key={story.slug} delay={(i % 4) * 0.06}>
              <CaseStudyCard story={story} className="h-full" />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <Button
              href="/results"
              variant="outline"
              size="lg"
              dataAnalytics="results_view_click"
            >
              View Success Stories
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
