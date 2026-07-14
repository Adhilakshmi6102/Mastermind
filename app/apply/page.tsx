import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply for Edition III",
  description:
    "Apply for GOAT Mastermind Edition III — a 3-day immersive authority-building Mastermind at Niraamaya Retreats, Kerala.",
  alternates: { canonical: "/apply" },
  openGraph: {
    title: "Apply for GOAT Mastermind Edition III",
    description:
      "Submit your application for the GOAT Mastermind. Reviewed within 24 hours.",
    url: "/apply",
  },
  robots: { index: false, follow: false },
};

export default function ApplyPage() {
  return (
    <section className="border-b border-white/5">
      <Container className="py-16 sm:py-24">
        <Reveal>
          <div className="mb-4 flex justify-center">
            <Badge>{siteConfig.edition} · Applications Open</Badge>
          </div>
          <h1 className="text-center font-serif text-4xl leading-tight text-white sm:text-5xl">
            Apply for Edition III
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-muted">
            {siteConfig.duration} · {siteConfig.location}. Applications are
            reviewed within 24 hours. Tell us about you and your authority goals.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl">
            <ApplicationForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
