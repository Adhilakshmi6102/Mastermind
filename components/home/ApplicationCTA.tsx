import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

const details = [
  { label: "Participants", value: "25" },
  { label: "Format", value: siteConfig.duration },
  { label: "Location", value: siteConfig.location },
];

export function ApplicationCTA() {
  return (
    <section className="border-t border-white/5">
      <Container className="py-20 sm:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-gold/20 bg-gradient-to-b from-gold/5 to-transparent p-10 text-center sm:p-14">
            <div className="mb-5 flex justify-center">
              <Badge>{siteConfig.edition} · Applications Open</Badge>
            </div>
            <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
              Edition III Applications Are Now Open
            </h2>

            <dl className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="font-serif text-2xl text-gold">{d.value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wide text-muted">
                    {d.label}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Applications are reviewed within 24 hours. Qualified candidates
              receive priority consideration — no fake urgency, just a clear
              next step.
            </p>

            <div className="mt-9 flex justify-center">
              <Button href="/apply" size="lg">
                Apply for Edition III
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
