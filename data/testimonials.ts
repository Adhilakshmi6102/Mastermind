export type Testimonial = {
  name: string;
  role: string;
  business?: string;
  /** Lazy-loaded only when present. Null = placeholder until GOAT supplies video. */
  videoSrc?: string | null;
  thumbnail?: string;
  quote?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Krishna",
    role: "Hair Stylist",
    business: "Page 3 - KNK",
    videoSrc: null,
    quote:
      "CONTENT REQUIRED — primary video testimonial to be supplied by GOAT team.",
  },
  {
    name: "Priyanthan Sridharan",
    role: "Fashion Entrepreneur",
    business: "The Curate",
    videoSrc: null,
  },
  {
    name: "Jenifar Maria",
    role: "Fashion Entrepreneur",
    business: "Zato Clothing",
    videoSrc: null,
  },
  {
    name: "Gokul Srinivasan",
    role: "Fitness Entrepreneur",
    business: "Aviate Gym & Ghost Squad",
    videoSrc: null,
  },
];
