import type { FaqItem } from "@/components/ui/Accordion";

export type FaqCategory = {
  category: string;
  items: FaqItem[];
};

const REQUIRED = "CONTENT REQUIRED FROM BUSINESS TEAM";

export const faqCategories: FaqCategory[] = [
  {
    category: "Eligibility",
    items: [
      {
        question: "Who is GOAT Mastermind for?",
        answer:
          "Entrepreneurs, coaches, founders, and experts who have strong expertise but limited visibility — and are ready to become recognised authorities in their category.",
      },
      {
        question: "Is there a minimum business stage or follower count required?",
        answer: REQUIRED,
      },
    ],
  },
  {
    category: "Mastermind Experience",
    items: [
      {
        question: "What happens during the 3 days?",
        answer:
          "Boardroom-style strategy sessions covering brand reset, high-ticket offer design, organic funnels, authority content, media production, and your 90-day implementation blueprint — hosted by Kennet and the GOAT team.",
      },
      {
        question: "How many participants are there?",
        answer: "Edition III is limited to 25 participants for an intimate experience.",
      },
      {
        question: "Is this an online course or a live event?",
        answer:
          "It is a live, in-person 3-day immersive Mastermind — not a recorded course. The learning continues afterwards through the 1-year Private Inner Circle.",
      },
    ],
  },
  {
    category: "Application Process",
    items: [
      {
        question: "How do I apply?",
        answer:
          "Submit your application through the /apply form. It takes a few minutes and covers your business, authority goals, and readiness.",
      },
      {
        question: "What happens after I apply?",
        answer:
          "Applications are reviewed within 24 hours. Qualified candidates receive priority consideration and clear next steps.",
      },
    ],
  },
  {
    category: "Location",
    items: [
      {
        question: "Where is Edition III held?",
        answer: "Niraamaya Retreats, Kerala — a private, curated 3-day setting.",
      },
    ],
  },
  {
    category: "Schedule",
    items: [
      {
        question: "What are the dates for Edition III?",
        answer: REQUIRED,
      },
      {
        question: "What is the daily format?",
        answer:
          "Each day moves through a focused theme — positioning and architecture, building systems and offers, then amplification and legacy — with sessions, labs, and 1:1 strategy time.",
      },
    ],
  },
  {
    category: "Investment & Payment",
    items: [
      {
        question: "What is the investment?",
        answer: REQUIRED,
      },
      {
        question: "Are payment plans available?",
        answer: REQUIRED,
      },
    ],
  },
  {
    category: "Refund Policy",
    items: [
      {
        question: "What is the refund policy?",
        answer: REQUIRED,
      },
    ],
  },
  {
    category: "Results & Expectations",
    items: [
      {
        question: "What kind of results can I expect?",
        answer:
          "Members leave with a repositioned brand, a high-ticket offer, an organic funnel, and a 90-day plan. See /results for verified public case studies.",
      },
      {
        question: "Do you guarantee specific revenue outcomes?",
        answer:
          "No. Results depend on your market, offer, and implementation. GOAT provides the systems and strategy; outcomes vary by individual.",
      },
    ],
  },
  {
    category: "Inner Circle",
    items: [
      {
        question: "What is the Private Inner Circle?",
        answer:
          "A 1-year membership with monthly boardroom Zoom calls, ongoing access to the GOAT System, audits, AI tools, and launch formulas to keep your authority compounding after the event.",
      },
    ],
  },
  {
    category: "Post-Event Support",
    items: [
      {
        question: "What support continues after the event?",
        answer:
          "You join the 1-year Private Inner Circle and receive a 90-day implementation blueprint, plus a 1:1 review meeting to align next steps.",
      },
    ],
  },
];
