import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IncludedItem } from "@/components/mastermind/IncludedItem";
import { offerItems } from "@/data/offer-items";

export function OfferStack() {
  return (
    <section className="border-t border-white/5 bg-ink">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="What's Included"
          title="A complete authority-building offer."
          description="Six pillars that turn the 3-day experience into a long-term brand asset."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offerItems.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.06}>
              <IncludedItem item={item} index={i} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
