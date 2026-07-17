export const siteConfig = {
  name: "GOAT Mastermind",
  title: "GOAT Mastermind — From Invisible to Authority in 90 Days",
  description:
    "A 3-day immersive authority-building Mastermind for entrepreneurs, coaches, founders, and experts. Edition III · Niraamaya Retreats, Kerala.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://goatmastermind.in",
  locale: "en_IN",
  tagline: "From Invisible to Authority in 90 Days",
  edition: "Edition III",
  location: "Niraamaya Retreats, Kerala",
  duration: "3-Day Intensive",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Mastermind", href: "/mastermind" },
    { label: "Results", href: "/results" },
    { label: "Insights", href: "/insights" },
    { label: "FAQ", href: "/faq" },
  ],
  social: {
    instagram: "https://instagram.com/",
  },
  contactEmail: "hello@goatmastermind.in",
} as const;

export type SiteConfig = typeof siteConfig;
