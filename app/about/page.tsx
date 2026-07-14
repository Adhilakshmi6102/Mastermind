import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ApplicationCTA } from "@/components/home/ApplicationCTA";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why GOAT Mastermind exists, the authority problem Kennet Alphy identified, and the story behind The GOAT Media and the GOAT Mastermind.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About GOAT Mastermind",
    description:
      "The authority problem, the GOAT Media experience, and Kennet Alphy's mission to build category leaders.",
    url: "/about",
  },
};

const sections = [
  {
    eyebrow: "Why We Exist",
    title: "Most talented entrepreneurs stay invisible.",
    body: [
      "The gap between a great expert and a recognised authority is rarely talent or effort. It is authority itself — the positioning, proof, and presence that make the market choose you first.",
      "GOAT Mastermind exists to close that gap. Not with more content for content's sake, but with the systems that turn what you already know into a category-defining personal brand.",
    ],
    alt: false,
  },
  {
    eyebrow: "The Problem Kennet Identified",
    title: "Expertise without authority gets ignored.",
    body: [
      "Working with founders and creators, Kennet kept seeing the same pattern: people posting constantly yet staying unknown, collecting engagement without leads, and building businesses that depended entirely on the founder showing up.",
      "The work was real. The visibility and positioning were not. And without authority, even the best experts lose to weaker competitors who simply show up louder.",
    ],
    alt: true,
  },
  {
    eyebrow: "The GOAT Media Experience",
    title: "Authority, engineered at scale.",
    body: [
      "Through The GOAT Media, Kennet has worked with 100+ high-performance personal brands and built an audience of over 1 million — redefining how modern authority is built and monetised.",
      "That work spans positioning, storytelling, content systems, and the operational backbone that lets a personal brand scale without the founder becoming the bottleneck.",
    ],
    alt: false,
  },
  {
    eyebrow: "Patterns We Keep Seeing",
    title: "The same four breaks, repeated.",
    body: [
      "Across hundreds of brands, four patterns show up again and again: a positioning gap, content with no underlying system, no high-ticket offer or funnel, and a founder who is the permanent bottleneck.",
      "Fix those four, and the trajectory of a brand changes. GOAT Mastermind is built entirely around fixing them.",
    ],
    alt: true,
  },
  {
    eyebrow: "Why GOAT Mastermind Was Created",
    title: "Years of 1:1 strategy, compressed.",
    body: [
      "The Mastermind was created to compress years of one-to-one brand strategy into a single immersive experience — and to extend it far beyond the room through the Private Inner Circle.",
      "Three days to reset and architect. One year to compound.",
    ],
    alt: false,
  },
  {
    eyebrow: "Kennet Alphy",
    title: "The strategist behind the system.",
    body: [
      "Kennet Alphy is CEO & Co-Founder of The GOAT Media — a trusted brand strategist and advisor to many of India's fastest-growing entrepreneurs, premium coaches, and emerging creators.",
      "Backed by a portfolio of 100+ personal brands and a following of over 1 million, he is known for blending positioning, storytelling, and content systems into scalable personal brand empires.",
    ],
    alt: true,
  },
  {
    eyebrow: "Our Vision",
    title: "A world where expertise is authority.",
    body: [
      "We envision a market where the best practitioners are also the most visible — where proven expertise is recognised, trusted, and chosen without a fight for attention.",
    ],
    alt: false,
  },
  {
    eyebrow: "Our Mission",
    title: "Turn under-leveraged experts into category leaders.",
    body: [
      "Our mission is simple and specific: take experts who are under-leveraged in the market and give them the systems to become the category leader everyone else is measured against.",
    ],
    alt: true,
  },
];

export default function AboutPage() {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kennet Alphy",
    jobTitle: "CEO & Co-Founder",
    worksFor: {
      "@type": "Organization",
      name: "The GOAT Media",
    },
    url: siteConfig.url,
    description:
      "Brand strategist and advisor helping entrepreneurs, coaches, and creators build authority.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />

      <section className="border-b border-white/5">
        <Container className="py-20 sm:py-28">
          <Reveal>
            <div className="mb-6 flex justify-center">
              <Badge>The Story</Badge>
            </div>
            <SectionHeading
              align="center"
              as="h1"
              title="From invisible to authority — the GOAT story."
              description={`Why ${siteConfig.name} exists, the problem it solves, and the mission behind ${siteConfig.edition}.`}
            />
          </Reveal>
        </Container>
      </section>

      {sections.map((section) => (
        <section
          key={section.title}
          className={section.alt ? "border-t border-white/5 bg-ink" : "border-t border-white/5"}
        >
          <Container className="py-16 sm:py-20">
            <Reveal>
              <div className="mx-auto max-w-3xl">
                <p className="text-xs uppercase tracking-[0.18em] text-gold">
                  {section.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl">
                  {section.title}
                </h2>
                <div className="mt-5 space-y-4">
                  {section.body.map((p, i) => (
                    <p
                      key={i}
                      className="text-base leading-relaxed text-muted"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      ))}

      <ApplicationCTA />
    </>
  );
}
