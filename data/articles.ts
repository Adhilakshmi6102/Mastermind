export type Article = {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string | null;
  updatedAt: string | null;
  coverImage?: string;
  /** Honest summary; full body is supplied by the GOAT content team. */
  excerpt: string;
  /** Introductory paragraphs (factual, no fabricated metrics). */
  intro: string[];
  bodyRequired: boolean;
};

export const articles: Article[] = [
  {
    slug: "how-to-build-a-powerful-personal-brand-in-india",
    title: "How to Build a Powerful Personal Brand in India",
    description:
      "A practical framework for Indian entrepreneurs and creators to build a personal brand that earns trust, authority, and premium opportunities.",
    author: "Kennet Alphy",
    publishedAt: null,
    updatedAt: null,
    excerpt:
      "A personal brand is the perceived authority you carry before a prospect ever buys. This guide breaks down the positioning, content, and consistency required to build one in the Indian market.",
    intro: [
      "In a market as crowded and relationship-driven as India, expertise alone rarely wins. What wins is remembered authority — the sense that you are the obvious, trusted choice in your category.",
      "Building a powerful personal brand is less about posting more and more about positioning sharply: who you serve, what you stand for, and the proof you accumulate over time.",
    ],
    bodyRequired: true,
  },
  {
    slug: "authority-building-vs-influencer-marketing",
    title: "Authority Building vs Influencer Marketing: What's the Difference?",
    description:
      "Why chasing reach without authority leaves revenue on the table — and how to build lasting credibility instead of rented attention.",
    author: "Kennet Alphy",
    publishedAt: null,
    updatedAt: null,
    excerpt:
      "Influencer marketing rents attention; authority building owns it. Understanding the difference changes how you spend time, money, and effort on growth.",
    intro: [
      "Influence is the ability to be seen. Authority is the reason people choose you. Both matter, but they are not the same asset — and confusing them is why many brands stay stuck.",
      "This article contrasts the two models and shows where authority compounds in a way rented reach never can.",
    ],
    bodyRequired: true,
  },
  {
    slug: "how-to-create-a-high-ticket-offer-that-sells",
    title: "How to Create a High-Ticket Offer That Sells",
    description:
      "The core principles behind an irresistible premium offer — value stacking, positioning, and price framing — without discounting your expertise.",
    author: "Kennet Alphy",
    publishedAt: null,
    updatedAt: null,
    excerpt:
      "A high-ticket offer sells on transformation and proof, not on price. Learn how to structure, package, and frame an offer premium buyers say yes to.",
    intro: [
      "Most experts underprice because they sell time instead of outcomes. A high-ticket offer reframes the exchange around the result you reliably create.",
      "We look at how value stacking, clear positioning, and confident price framing turn expertise into an offer that sells itself to the right buyer.",
    ],
    bodyRequired: true,
  },
  {
    slug: "25-content-hooks-that-make-your-reels-go-viral",
    title: "25 Content Hooks That Can Make Your Reels Go Viral",
    description:
      "The anatomy of a scroll-stopping hook and a framework you can reuse to make authority-building content that actually gets watched.",
    author: "Kennet Alphy",
    publishedAt: null,
    updatedAt: null,
    excerpt:
      "The first second decides everything. This piece breaks down why hooks work and how to systematically produce them for short-form video.",
    intro: [
      "Attention is the real currency of short-form content. A strong hook does not trick the viewer — it earns the next three seconds with a clear, relevant promise.",
      "We explore the structure of effective hooks and how to build a reusable system instead of waiting for inspiration.",
    ],
    bodyRequired: true,
  },
  {
    slug: "mastermind-vs-online-course",
    title: "Mastermind vs Online Course: Which Is Better for Entrepreneurs?",
    description:
      "When an immersive Mastermind beats a self-paced course — and how to choose the right vehicle for your growth stage.",
    author: "Kennet Alphy",
    publishedAt: null,
    updatedAt: null,
    excerpt:
      "Courses scale knowledge; masterminds compress transformation. The right choice depends on where you are and what you are trying to becomes.",
    intro: [
      "Online courses are excellent at distributing knowledge at scale. Masterminds are excellent at producing breakthroughs through proximity, strategy, and accountability.",
      "This comparison helps you decide which environment matches your current stage and your authority goals.",
    ],
    bodyRequired: true,
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
