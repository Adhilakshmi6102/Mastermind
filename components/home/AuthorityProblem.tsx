import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const problems = [
  {
    title: "Creating content without building authority",
    detail:
      "Posts go out, but they don't position you as the obvious expert people pay a premium to work with.",
  },
  {
    title: "Getting engagement without premium leads",
    detail:
      "Likes and views feel good — yet the pipeline stays empty and the revenue doesn't follow.",
  },
  {
    title: "Weak personal brand positioning",
    detail:
      "You blend into a crowded market instead of owning a category buyers immediately trust.",
  },
  {
    title: "A business that depends heavily on the founder",
    detail:
      "Every deal, every post, every decision runs through you — and that caps your growth.",
  },
  {
    title: "Less experienced competitors becoming more visible",
    detail:
      "Rivals with weaker expertise still win attention because they show up with more authority.",
  },
];

export function AuthorityProblem() {
  return (
    <section className="border-t border-white/5 bg-ink">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="The Authority Problem"
          title="You're working hard and still staying invisible."
          description="Most talented entrepreneurs, coaches, and experts hit the same wall. It isn't a work-ethic problem — it's an authority problem."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-0">
          {problems.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.06}
              className="flex gap-5 bg-deep-black p-6 sm:p-7 lg:items-baseline lg:gap-8 lg:border-b lg:border-white/5 lg:last:border-b-0"
            >
              <span className="font-serif text-lg text-gold/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-medium text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 max-w-2xl font-serif text-2xl text-white sm:text-3xl">
            GOAT Mastermind is designed to change that.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
