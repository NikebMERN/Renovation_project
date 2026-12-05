export const reviewUrl = "https://g.page/r/REPLACE_ME/review";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    id: "maria",
    quote:
      "Samuel showed up when he said he would and left the kitchen looking better than the drawings.",
    name: "Maria L.",
    rating: 5,
  },
  {
    id: "james",
    quote:
      "Our bathroom remodel stayed tidy, and every tile line came out straight. We would hire him again.",
    name: "James P.",
    rating: 5,
  },
  {
    id: "aisha",
    quote:
      "The floors went from dull to warm in a few days. Clear pricing and no surprises.",
    name: "Aisha K.",
    rating: 5,
  },
  {
    id: "robert",
    quote:
      "Reliable from the first call through the last coat of paint. The house feels finished.",
    name: "Robert D.",
    rating: 5,
  },
];
