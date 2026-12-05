import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  Bath,
  BrickWall,
  CookingPot,
  DoorOpen,
  Fence,
  Frame,
  Grid2x2,
  Hammer,
  Layers,
  Paintbrush,
  PaintRoller,
  PanelTop,
  Ruler,
  Sparkles,
  Square,
  Trees,
  Wrench,
  Zap,
} from "lucide-react";

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "remodeling",
    name: "Remodeling",
    description: "Full-home upgrades planned and finished with care.",
    icon: Hammer,
  },
  {
    id: "bathroom",
    name: "Bathroom",
    description: "Modern baths built for comfort and lasting value.",
    icon: Bath,
  },
  {
    id: "kitchen",
    name: "Kitchen",
    description: "Cabinets, counters, and layouts that work hard daily.",
    icon: CookingPot,
  },
  {
    id: "doors",
    name: "Doors",
    description: "Interior and exterior doors installed to fit true.",
    icon: DoorOpen,
  },
  {
    id: "windows",
    name: "Windows",
    description: "Efficient window installs that tighten up the home.",
    icon: AppWindow,
  },
  {
    id: "drywall",
    name: "Drywall",
    description: "Smooth walls repaired, patched, and ready to finish.",
    icon: Square,
  },
  {
    id: "texture",
    name: "Texture",
    description: "Matched wall textures for a seamless, clean look.",
    icon: Sparkles,
  },
  {
    id: "stucco",
    name: "Stucco",
    description: "Exterior stucco repair and refresh that lasts.",
    icon: BrickWall,
  },
  {
    id: "electric",
    name: "Electric",
    description: "Safe electrical fixes for lights, outlets, and more.",
    icon: Zap,
  },
  {
    id: "plumbing",
    name: "Plumbing",
    description: "Reliable plumbing repairs and fixture upgrades.",
    icon: Wrench,
  },
  {
    id: "tile",
    name: "Tile",
    description: "Precise tile work for floors, showers, and backsplashes.",
    icon: Grid2x2,
  },
  {
    id: "wood-floor",
    name: "Wood Floor",
    description: "Hardwood install, repair, and refinishing done right.",
    icon: Layers,
  },
  {
    id: "laminate",
    name: "Laminate",
    description: "Durable laminate floors with clean, tight seams.",
    icon: PanelTop,
  },
  {
    id: "interior-painting",
    name: "Interior Painting",
    description: "Crisp interior paint for rooms that feel brand new.",
    icon: Paintbrush,
  },
  {
    id: "exterior-painting",
    name: "Exterior Painting",
    description: "Weather-ready exterior coats with sharp trim lines.",
    icon: PaintRoller,
  },
  {
    id: "fence",
    name: "Fence",
    description: "Fence builds and repairs that strengthen the property.",
    icon: Fence,
  },
  {
    id: "deck",
    name: "Deck",
    description: "Outdoor decks built for gatherings and daily use.",
    icon: Trees,
  },
  {
    id: "framing",
    name: "Framing",
    description: "Solid framing that sets every remodel up for success.",
    icon: Frame,
  },
  {
    id: "molding",
    name: "Molding",
    description: "Trim and molding details that finish spaces cleanly.",
    icon: Ruler,
  },
];
