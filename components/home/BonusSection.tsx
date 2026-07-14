import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bonuses } from "@/data/bonuses";

export function BonusSection() {
  const { headline, valueLabel, confirmed, items } = bonuses;

  return (
    <section className="border-t border-white/5">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="Exclusive Bonuses"
          title={confirmed ? valueLabel : headline}
          description="Premium resources given to every Edition III member — built to accelerate implementation after the event."
        />

        <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((bonus, i) => (
            <Reveal
              key={bonus.title}
              delay={(i % 3) * 0.05}
              className="border-t border-white/10 pt-5"
            >
              <h3 className="text-base font-medium text-white">
                <span className="mr-2 text-gold/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {bonus.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {bonus.description}
              </p>
            </Reveal>
          ))}
        </div>

        {!confirmed ? (
          <p className="mt-10 text-xs uppercase tracking-wide text-muted">
            Bonus value pending confirmation from the business team.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
