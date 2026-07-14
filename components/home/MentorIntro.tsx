import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const trustIndicators = [
  { value: "500+", label: "Entrepreneurs Coached" },
  { value: "100+", label: "Personal Brands" },
  { value: "4.9", label: "Mentor Rating" },
];

export function MentorIntro() {
  return (
    <section className="border-t border-white/5 bg-ink">
      <Container className="py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div
              aria-hidden
              className="flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/15 via-deep-black to-deep-black"
            >
              <span className="font-serif text-6xl text-gold/70">KA</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Badge>Mentor</Badge>
            <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
              Kennet Alphy
            </h2>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-gold">
              CEO & Co-Founder, The GOAT Media
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Kennet Alphy is a trusted brand strategist and advisor to many of
              India&apos;s fastest-growing entrepreneurs, premium coaches, and
              emerging creators. He has transformed under-leveraged experts into
              dominant digital voices — blending positioning, storytelling, and
              content systems into scalable personal brand empires.
            </p>

            <dl className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {trustIndicators.map((item) => (
                <div key={item.label}>
                  <dt className="font-serif text-2xl text-gold">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Button href="/about" variant="outline">
                Discover Kennet&apos;s Story
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
