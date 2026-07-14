export type SuccessStory = {
  slug: string;
  name: string;
  role: string;
  business?: string;
  location: string;
  /** Verified public metric only — do not invent. */
  verifiedMetric?: { label: string; value: string };
  /** Narrative fields are populated from GOAT-verified case study copy only. */
  before?: string;
  challenge?: string;
  goatStrategy?: string;
  transformation?: string;
  result?: string;
  image?: string;
};

export const successStories: SuccessStory[] = [
  {
    slug: "krishna",
    name: "Krishna",
    role: "Hair Stylist",
    business: "Page 3 - KNK",
    location: "Australia",
    verifiedMetric: { label: "Instagram Followers", value: "597K" },
  },
  {
    slug: "priyanthan-sridharan",
    name: "Priyanthan Sridharan",
    role: "Fashion Entrepreneur",
    business: "The Curate",
    location: "Pattukotai",
    verifiedMetric: { label: "Instagram Followers", value: "353K" },
  },
  {
    slug: "jenifar-maria",
    name: "Jenifar Maria",
    role: "Fashion Entrepreneur",
    business: "Zato Clothing",
    location: "Chennai",
    verifiedMetric: { label: "Instagram Followers", value: "849K" },
  },
  {
    slug: "gokul-srinivasan",
    name: "Gokul Srinivasan",
    role: "Fitness Entrepreneur",
    business: "Aviate Gym & Ghost Squad",
    location: "Chennai",
    verifiedMetric: { label: "Instagram Followers", value: "777K" },
  },
];
