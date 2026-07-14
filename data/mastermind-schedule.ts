export type ScheduleDay = {
  day: string;
  title: string;
  focus: string;
  blocks: { label: string; detail: string }[];
};

/**
 * High-level experience outline only. Specific proprietary session content,
 * timings, and facilitation details are intentionally omitted.
 */
export const mastermindSchedule: ScheduleDay[] = [
  {
    day: "Day 1",
    title: "Position & Architect",
    focus: "Clarity, category, and the authority foundation.",
    blocks: [
      {
        label: "Brand Reset & Authority Setup",
        detail: "Reposition your personal brand for instant trust and attention.",
      },
      {
        label: "Category King Positioning",
        detail: "Define the niche and IP that make you the only obvious choice.",
      },
      {
        label: "Authority Triangle Session",
        detail: "Map the market segments you will capture and lead.",
      },
    ],
  },
  {
    day: "Day 2",
    title: "Build & Systemise",
    focus: "Offers, funnels, content systems, and teams.",
    blocks: [
      {
        label: "High-Ticket Offer Lab",
        detail: "Architect your premium offer, pricing, and value stack.",
      },
      {
        label: "₹1 Crore Funnel & Offer Design",
        detail: "Build the organic funnel that converts cold to client.",
      },
      {
        label: "Content Operations & Teams",
        detail: "Systemise delivery and structure your creative team.",
      },
    ],
  },
  {
    day: "Day 3",
    title: "Amplify & Legacy",
    focus: "Media, community, monetisation, and the long game.",
    blocks: [
      {
        label: "Authority Media Kit Production",
        detail: "Capture your brand story and camera-ready assets.",
      },
      {
        label: "Community & Monetisation",
        detail: "Design your inner circle and scalable revenue model.",
      },
      {
        label: "90-Day Market Leader Blueprint",
        detail: "Leave with a clear implementation roadmap and next steps.",
      },
    ],
  },
];
