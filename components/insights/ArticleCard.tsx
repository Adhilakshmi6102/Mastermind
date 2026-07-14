import Link from "next/link";
import type { Article } from "@/data/articles";

function formatDate(value: string | null) {
  if (!value) return "To be published";
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex flex-col rounded-2xl border border-white/10 bg-deep-black p-6 transition-colors duration-300 hover:border-gold/40"
    >
      <p className="text-xs uppercase tracking-[0.18em] text-gold">
        {article.author}
      </p>
      <h3 className="mt-3 text-lg font-medium text-white group-hover:text-gold">
        {article.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {article.excerpt}
      </p>
      <p className="mt-5 text-xs text-muted">
        {formatDate(article.publishedAt)}
      </p>
    </Link>
  );
}
