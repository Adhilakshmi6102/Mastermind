export type Bonus = {
  title: string;
  description: string;
};

/**
 * The ₹10,00,000 value must only be displayed once confirmed by the business
 * team. Flip `confirmed` to true (and verify the figure) before production.
 */
export const bonuses = {
  headline: "Exclusive Bonuses",
  valueLabel: "₹10,00,000 Worth of Bonuses",
  confirmed: false,
  items: [
    {
      title: "Content Hook Database",
      description: "1000+ proven hooks to fuel authority content.",
    },
    {
      title: "Personal Brand Blueprint Template",
      description: "A ready framework to structure your brand.",
    },
    {
      title: "High-Ticket Offer Creation Framework",
      description: "Build offers that sell on value, not price.",
    },
    {
      title: "Team Hiring & Management Guide",
      description: "Hire and lead a world-class creative team.",
    },
    {
      title: "Authority Building Playbook",
      description: "The repeatable path to category authority.",
    },
    {
      title: "Storyteller Playbook",
      description: "Turn expertise into narratives that convert.",
    },
    {
      title: "Community Building Framework",
      description: "Design a tribe that converts for life.",
    },
    {
      title: "500+ Proven Viral Content Formats",
      description: "Battle-tested formats you can deploy fast.",
    },
    {
      title: "Virality Blueprint",
      description: "Instagram and YouTube virality systems.",
    },
  ] satisfies Bonus[],
};
