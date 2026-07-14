"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stages = [
  {
    label: "Invisible",
    description: "Talented, but unknown in your market.",
  },
  {
    label: "Positioned",
    description: "A clear category and message that separates you.",
  },
  {
    label: "Trusted",
    description: "Audiences believe you and choose to follow.",
  },
  {
    label: "Authority",
    description: "The go-to expert buyers seek out first.",
  },
  {
    label: "Market Leader",
    description: "You set the standard others are measured against.",
  },
];

export function TransformationJourney() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-white/5">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          eyebrow="The Transformation"
          title="From unknown to authority."
          description="From struggling to scaling. From invisible to influential."
          align="center"
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[14px] hidden h-px bg-gradient-to-r from-gold/10 via-gold/40 to-gold/10 lg:block"
          />

          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {stages.map((stage, i) => (
              <motion.li
                key={stage.label}
                className="relative flex flex-col items-center text-center"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: reduce ? 0 : i * 0.12,
                  ease: "easeOut",
                }}
              >
                <span className="z-10 flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 bg-deep-black text-[11px] font-medium text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-serif text-xl uppercase tracking-wide text-white sm:text-2xl">
                  {stage.label}
                </h3>
                <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">
                  {stage.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
