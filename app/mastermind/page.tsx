import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SecretCard } from "@/components/mastermind/SecretCard";
import { ScheduleTimeline } from "@/components/mastermind/ScheduleTimeline";
import { OfferStack } from "@/components/home/OfferStack";
import { ApplicationCTA } from "@/components/home/ApplicationCTA";
import { mastermindSecrets } from "@/data/mastermind-secrets";
import { mastermindSchedule } from "@/data/mastermind-schedule";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "The GOAT Mastermind Experience",
  description:
    "A 3-day immersive authority-building Mastermind — the 10 secrets, the 3-day experience, what's included, and the Private Inner Circle.",
  alternates: { canonical: "/mastermind" },
  openGraph: {
    title: "The GOAT Mastermind Experience",
    description:
      "Explore the complete GOAT Mastermind — 10 secrets, 3-day intensive, and the 1-year Private Inner Circle.",
    url: "/mastermind",
  },
};

const audience = [
  {
    title: "Entrepreneurs",
    detail:
      "Scaling past founder-dependence and building a brand that sells without you in every room.",
  },
  {
    title: "Coaches & Consultants",
    detail:
      "Moving from low-ticket hours to a premium, authority-led practice.",
  },
  {
    title: "Founders",
    detail:
      "Positioning a category-leading personal brand that attracts capital, talent, and PR.",
  },
  {
    title: "Experts & Creators",
    detail:
      "Turning hard-won expertise into a recognisable, monetisable authority.",
  },
];

const ipAssets = [
  "Brand Reset & Authority Setup frameworks",
  "Authority Triangle Formula and market-capture models",
  "1000+ Content Hooks and proven script systems",
  "90-Day Market Leader Blueprint",
  "Rockstar Creative Team hiring and SOP systems",
];

export default function MastermindPage() {
  return (
    <>
      {/* 1. Introduction */}
      <section className="border-b border-white/5">
        <Container className="py-20 sm:py-28">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge>{siteConfig.edition}</Badge>
              <span className="text-xs uppercase tracking-[0.18em] text-muted">
                {siteConfig.location} · {siteConfig.duration}
              </span>
            </div>
            <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
              The GOAT Mastermind Experience
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              A 3-day immersive authority-building Mastermind for entrepreneurs,
              coaches, founders, and experts — designed to reposition you as the
              recognised authority in your category and equip you with the
              systems to stay there.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 2. Who this is for */}
      <section className="border-t border-white/5 bg-ink">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow="Who This Is For"
            title="Built for experts ready to become authorities."
            description="If your expertise is stronger than your visibility, this is where that changes."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {audience.map((item, i) => (
              <Reveal
                key={item.title}
                delay={(i % 2) * 0.06}
                className="flex gap-4 rounded-2xl border border-white/10 bg-deep-black p-6"
              >
                <span aria-hidden className="mt-1 text-gold">
                  ✦
                </span>
                <div>
                  <h3 className="text-base font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. 10 Secrets breakdown */}
      <section className="border-t border-white/5">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow="10 Secrets"
            title="What you'll discover inside the Mastermind."
            description="Ten authority-driven secrets top coaches, entrepreneurs, and premium brands use to scale."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {mastermindSecrets.map((secret) => (
              <SecretCard key={secret.number} secret={secret} />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. 3-day experience / schedule */}
      <section className="border-t border-white/5 bg-ink">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            eyebrow="The 3-Day Experience"
            title="Three days. One transformation."
            description="A focused, boardroom-style intensive — not a conference. High-level outline below."
          />
          <div className="mt-12">
            <ScheduleTimeline days={mastermindSchedule} />
          </div>
        </Container>
      </section>

      {/* 5. What's included */}
      <OfferStack />

      {/* 6. GOAT frameworks and IP */}
      <section className="border-t border-white/5">
        <Container className="py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Frameworks & IP"
                title="You leave with the GOAT IP."
                description="Members gain access to the proprietary GOAT frameworks and playbooks that power The GOAT Media's client results — implemented live during the event."
                className="max-w-none"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="space-y-4 border-t border-white/10 pt-2">
                {ipAssets.map((asset) => (
                  <li
                    key={asset}
                    className="flex items-start gap-3 border-b border-white/10 pb-4 text-white/90"
                  >
                    <span aria-hidden className="mt-1 text-gold">
                      →
                    </span>
                    <span className="text-sm leading-relaxed">{asset}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 7. Private Inner Circle */}
      <section className="border-t border-white/5 bg-ink">
        <Container className="py-20 sm:py-28">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-3xl border border-gold/20 bg-gradient-to-b from-gold/5 to-transparent p-10 text-center sm:p-14">
              <Badge>1-Year Access</Badge>
              <h2 className="mt-5 font-serif text-3xl text-white sm:text-4xl">
                The Private Inner Circle
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
                The event is the start, not the finish. For twelve months after
                Edition III, you stay inside the Private Inner Circle — monthly
                boardroom calls with powerful entrepreneurs, ongoing access to
                the GOAT System, audits, AI tools, and launch formulas to keep
                your authority compounding.
              </p>
              <div className="mt-8">
                <Button href="/apply" size="lg">
                  Apply for Edition III
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 8. Application CTA */}
      <ApplicationCTA />
    </>
  );
}
