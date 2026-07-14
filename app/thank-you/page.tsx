import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Application Received",
  description:
    "Your GOAT Mastermind application has been received. Our team reviews every application within 24 hours.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <section className="border-b border-white/5">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-6 flex justify-center">
              <Badge>Application Received</Badge>
            </div>
            <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
              Your application is in.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Thank you — your application for {siteConfig.edition} has been
              received and logged for review. This does not confirm a place;
              every application is reviewed individually.
            </p>

            <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-white/10 bg-ink p-6 text-left">
              <h2 className="text-sm font-medium uppercase tracking-wide text-gold">
                What happens next
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/90">
                <li>
                  Our team reviews every application within{" "}
                  <span className="text-white">24 hours</span>.
                </li>
                <li>
                  You will receive a confirmation email with your next steps.
                </li>
                <li>
                  If your application moves forward, we will reach out directly
                  with the details for {siteConfig.edition}.
                </li>
              </ul>
            </div>

            <p className="mx-auto mt-8 max-w-xl text-sm text-muted">
              Need anything in the meantime? Explore more of GOAT Mastermind
              below.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/" variant="outline">
                Back to Home
              </Button>
              <Button href="/mastermind" variant="ghost">
                Explore the Mastermind
              </Button>
              <Button href="/results" variant="ghost">
                View Success Stories
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
