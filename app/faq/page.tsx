import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { faqCategories } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about GOAT Mastermind — eligibility, experience, application, location, investment, Inner Circle, and post-event support.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "GOAT Mastermind — FAQ",
    description:
      "Objection-handling answers about the GOAT Mastermind experience and application.",
    url: "/faq",
  },
};

export default function FaqPage() {
  return (
    <section className="border-b border-white/5">
      <Container className="py-20 sm:py-28">
        <Reveal>
          <div className="mb-6 flex justify-center">
            <Badge>FAQ</Badge>
          </div>
          <SectionHeading
            align="center"
            as="h1"
            title="Questions, answered."
            description="The practical details before you apply. Items marked as content-required are confirmed with the business team."
          />
        </Reveal>

        <div className="mt-14 space-y-14">
          {faqCategories.map((group) => (
            <Reveal key={group.category}>
              <div className="mx-auto max-w-3xl">
                <h2 className="mb-2 font-serif text-2xl text-gold">
                  {group.category}
                </h2>
                <Accordion items={group.items} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
