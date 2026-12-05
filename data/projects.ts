export const projectCategories = [
  "All",
  "Kitchen",
  "Bathroom",
  "Flooring",
  "Painting",
  "Outdoor",
  "Other",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectFilter = Exclude<ProjectCategory, "All">;

export type Project = {
  id: string;
  title: string;
  category: ProjectFilter;
  description: string;
  beforeImage: string;
  afterImage: string;
  width: number;
  height: number;
};

export const projects: Project[] = [
  {
    id: "kitchen-01",
    title: "Oak Cabinet Refresh",
    category: "Kitchen",
    description:
      "Worn oak cabinets refinished, hardware replaced, and the work triangle opened up.",
    beforeImage: "/images/kitchen-01-before.png",
    afterImage: "/images/kitchen-01-after.png",
    width: 800,
    height: 1040,
  },
  {
    id: "kitchen-02",
    title: "Modern Galley Kitchen",
    category: "Kitchen",
    description:
      "A narrow galley gained light counters, new tile, and cleaner storage.",
    beforeImage: "/images/kitchen-02-before.png",
    afterImage: "/images/kitchen-02-after.png",
    width: 1040,
    height: 720,
  },
  {
    id: "bathroom-01",
    title: "Primary Bath Remodel",
    category: "Bathroom",
    description:
      "Tub, tile, and vanity replaced for a brighter primary bathroom.",
    beforeImage: "/images/bathroom-01-before.png",
    afterImage: "/images/bathroom-01-after.png",
    width: 800,
    height: 1100,
  },
  {
    id: "bathroom-02",
    title: "Guest Bath Refresh",
    category: "Bathroom",
    description:
      "A dated guest bath updated with new fixtures, paint, and flooring.",
    beforeImage: "/images/bathroom-02-before.png",
    afterImage: "/images/bathroom-02-after.png",
    width: 960,
    height: 720,
  },
  {
    id: "flooring-01",
    title: "Hardwood Hall and Living Room",
    category: "Flooring",
    description:
      "Scuffed floors sanded and refinished into one continuous hardwood run.",
    beforeImage: "/images/flooring-01-before.png",
    afterImage: "/images/flooring-01-after.png",
    width: 1080,
    height: 680,
  },
  {
    id: "painting-01",
    title: "Whole-Home Interior Paint",
    category: "Painting",
    description:
      "Walls, trim, and ceilings painted for a clean, even finish throughout.",
    beforeImage: "/images/painting-01-before.png",
    afterImage: "/images/painting-01-after.png",
    width: 760,
    height: 980,
  },
  {
    id: "outdoor-01",
    title: "Cedar Back Deck",
    category: "Outdoor",
    description:
      "A tired deck rebuilt in cedar with safer rails and a wider landing.",
    beforeImage: "/images/outdoor-01-before.png",
    afterImage: "/images/outdoor-01-after.png",
    width: 1100,
    height: 740,
  },
  {
    id: "other-01",
    title: "Interior Door and Trim Package",
    category: "Other",
    description:
      "Doors, casing, and baseboards replaced so the rooms finish cleanly.",
    beforeImage: "/images/other-01-before.png",
    afterImage: "/images/other-01-after.png",
    width: 840,
    height: 840,
  },
];
