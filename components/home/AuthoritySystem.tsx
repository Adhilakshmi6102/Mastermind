import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { authoritySystems } from "@/data/authority-systems";

export function AuthoritySystem() {
  return (
    <section className="border-t border-white/5 bg-ink">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="The GOAT Authority System"
          title="Six systems that build authority — not just content."
          description="Each system targets a specific failure point in how experts grow, and replaces it with a repeatable outcome."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {authoritySystems.map((system, i) => (
            <Reveal
              key={system.number}
              delay={(i % 3) * 0.08}
              className="group flex flex-col rounded-2xl border border-white/10 bg-deep-black p-7 transition-colors duration-300 hover:border-gold/40"
            >
              <span className="font-serif text-3xl text-gold/70">
                {system.number}
              </span>
              <h3 className="mt-4 text-lg font-medium text-white">
                {system.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {system.problem}
              </p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/90">
                <span className="text-gold">Outcome → </span>
                {system.outcome}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
