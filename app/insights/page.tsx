import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard } from "@/components/insights/ArticleCard";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Authority-building insights from Kennet Alphy and The GOAT Media — personal branding, high-ticket offers, content strategy, and Mastermind thinking.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "GOAT Mastermind — Insights",
    description:
      "Articles on authority building, personal branding, and premium growth.",
    url: "/insights",
  },
};

export default function InsightsPage() {
  return (
    <section className="border-b border-white/5">
      <Container className="py-20 sm:py-28">
        <Reveal>
          <div className="mb-6 flex justify-center">
            <Badge>Insights</Badge>
          </div>
          <SectionHeading
            align="center"
            as="h1"
            title="Authority, decoded."
            description="Practical perspectives on personal branding, high-ticket offers, content strategy, and the Mastermind way of building influence."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.slug} delay={(i % 3) * 0.06}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
