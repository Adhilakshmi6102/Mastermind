import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

const trustIndicators = [
  { value: "500+", label: "Entrepreneurs Coached" },
  { value: "100+", label: "Personal Brands" },
  { value: "1M+", label: "Audience Built" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          {/* <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge>{siteConfig.edition}</Badge>
              <span className="text-xs uppercase tracking-[0.18em] text-muted">
                {siteConfig.location} · {siteConfig.duration}
              </span>
            </div>
          </Reveal> */}

          <Reveal delay={0.05}>
            <h1 className="font-serif text-4xl leading-[1.05] text-white sm:text-5xl md:text-6xl">
              From Invisible to Authority in 90 Days
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              A 3-day immersive authority-building Mastermind for entrepreneurs,
              coaches, founders, and experts — designed to turn what you know
              into a category-defining personal brand.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button href="/apply" size="lg" dataAnalytics="hero_apply_click">
                Apply for Edition III
              </Button>
              <Button
                href="/mastermind"
                size="lg"
                variant="outline"
                dataAnalytics="mastermind_explore_click"
              >
                Explore the Mastermind
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {trustIndicators.map((item) => (
                <div key={item.label}>
                  <dt className="font-serif text-2xl text-gold sm:text-3xl">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-muted">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
