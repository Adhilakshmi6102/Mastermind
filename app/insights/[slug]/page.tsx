import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getArticle, articles } from "@/data/articles";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

function formatDate(value: string | null) {
  if (!value) return "To be published";
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };

  const url = `/insights/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url,
      publishedTime: article.publishedAt ?? undefined,
      modifiedTime: article.updatedAt ?? undefined,
      authors: [article.author],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    author: { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    mainEntityOfPage: `${siteConfig.url}/insights/${article.slug}`,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${siteConfig.url}/insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${siteConfig.url}/insights/${article.slug}`,
      },
    ],
  };

  return (
    <article className="border-b border-white/5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <Container className="py-20 sm:py-28">
        <Reveal>
          <Link
            href="/insights"
            className="text-sm text-muted transition-colors hover:text-gold"
          >
            ← All Insights
          </Link>
          <div className="mb-5 mt-6 flex flex-wrap items-center gap-3">
            <Badge>{article.author}</Badge>
            <span className="text-xs uppercase tracking-[0.18em] text-muted">
              {formatDate(article.publishedAt)}
            </span>
          </div>
          <h1 className="max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {article.excerpt}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 max-w-2xl space-y-5">
            {article.intro.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-white/90">
                {p}
              </p>
            ))}

            {article.bodyRequired ? (
              <div className="mt-8 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-sm text-muted">
                Full article content will be published by the GOAT content team.
                The structure, SEO metadata, and structured data are in place.
              </div>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 max-w-2xl border-t border-white/10 pt-8">
            <h2 className="font-serif text-2xl text-white">
              Ready to build your authority?
            </h2>
            <p className="mt-3 text-sm text-muted">
              Turn these ideas into a 90-day transformation inside GOAT
              Mastermind.
            </p>
            <div className="mt-6">
              <Button href="/apply">Apply for Edition III</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </article>
  );
}
