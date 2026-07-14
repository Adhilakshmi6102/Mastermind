import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { mastermindSecrets } from "@/data/mastermind-secrets";

export function MastermindPreview() {
  return (
    <section className="border-t border-white/5">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Inside the Mastermind"
          title="10 Secrets Behind Authority-Driven Brands"
          description="A concise look at what members discover inside the GOAT Mastermind experience."
        />

        <ol className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {mastermindSecrets.map((secret, i) => (
            <Reveal
              key={secret.number}
              delay={(i % 2) * 0.06}
              className="flex gap-4 border-t border-white/10 pt-5"
            >
              <span className="font-serif text-lg text-gold/70">
                {secret.number}
              </span>
              <div>
                <h3 className="text-base font-medium text-white">
                  {secret.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {secret.problem}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <Button
              href="/mastermind"
              variant="outline"
              size="lg"
              dataAnalytics="mastermind_explore_click"
            >
              Explore the Full Mastermind
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
