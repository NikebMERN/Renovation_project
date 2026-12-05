function icon(body) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

export const services = [
  {
    name: "Remodeling",
    description: "Full-home upgrades planned and finished with care.",
    icon: icon('<path d="M14 4l6 6-3 1-7 7-3-3 7-7z"/><path d="M4 20l5-5"/>'),
  },
  {
    name: "Bathroom",
    description: "Modern baths built for comfort and lasting value.",
    icon: icon('<path d="M4 13h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 13V7a2 2 0 0 1 4 0"/>'),
  },
  {
    name: "Kitchen",
    description: "Cabinets, counters, and layouts that work hard daily.",
    icon: icon('<path d="M6 3v10a3 3 0 0 0 6 0V3"/><path d="M9 3v6"/><path d="M15 8h4l-1 13h-2z"/>'),
  },
  {
    name: "Doors",
    description: "Interior and exterior doors installed to fit true.",
    icon: icon('<path d="M6 3h10a2 2 0 0 1 2 2v16H6z"/><path d="M14 12h.01"/>'),
  },
  {
    name: "Windows",
    description: "Efficient window installs that tighten up the home.",
    icon: icon('<path d="M4 5h16v14H4z"/><path d="M12 5v14"/><path d="M4 12h16"/>'),
  },
  {
    name: "Drywall",
    description: "Smooth walls repaired, patched, and ready to finish.",
    icon: icon('<path d="M5 5h14v14H5z"/>'),
  },
  {
    name: "Texture",
    description: "Matched wall textures for a seamless, clean look.",
    icon: icon('<path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/>'),
  },
  {
    name: "Stucco",
    description: "Exterior stucco repair and refresh that lasts.",
    icon: icon('<path d="M3 7h18"/><path d="M3 12h18"/><path d="M3 17h18"/><path d="M8 7v5"/><path d="M16 12v5"/>'),
  },
  {
    name: "Electric",
    description: "Safe electrical fixes for lights, outlets, and more.",
    icon: icon('<path d="M13 3L5 14h7l-1 7 8-11h-7z"/>'),
  },
  {
    name: "Plumbing",
    description: "Reliable plumbing repairs and fixture upgrades.",
    icon: icon('<path d="M14 7a4 4 0 0 0-5 5L4 17l3 3 5-5a4 4 0 0 0 5-5l-3 3-2-2z"/>'),
  },
  {
    name: "Tile",
    description: "Precise tile work for floors, showers, and backsplashes.",
    icon: icon('<path d="M4 4h7v7H4z"/><path d="M13 4h7v7h-7z"/><path d="M4 13h7v7H4z"/><path d="M13 13h7v7h-7z"/>'),
  },
  {
    name: "Wood Floor",
    description: "Hardwood install, repair, and refinishing done right.",
    icon: icon('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
  },
  {
    name: "Laminate",
    description: "Durable laminate floors with clean, tight seams.",
    icon: icon('<path d="M4 5h16v6H4z"/><path d="M4 13h16v6H4z"/>'),
  },
  {
    name: "Interior Painting",
    description: "Crisp interior paint for rooms that feel brand new.",
    icon: icon('<path d="M14 4l6 6-8 8H8v-4z"/><path d="M7 17c-2 1-3 3-3 3s2-1 3-3"/>'),
  },
  {
    name: "Exterior Painting",
    description: "Weather-ready exterior coats with sharp trim lines.",
    icon: icon('<path d="M4 6h12a3 3 0 0 1 3 3v1H7V9a3 3 0 0 0-3-3z"/><path d="M10 10v9"/>'),
  },
  {
    name: "Fence",
    description: "Fence builds and repairs that strengthen the property.",
    icon: icon('<path d="M5 10V4l3 2 3-2v16"/><path d="M5 14h6"/><path d="M14 10V4l3 2 3-2v16"/><path d="M14 14h6"/>'),
  },
  {
    name: "Deck",
    description: "Outdoor decks built for gatherings and daily use.",
    icon: icon('<path d="M12 21V12"/><path d="M8 12l4-8 4 8z"/><path d="M6 16l6-6 6 6"/>'),
  },
  {
    name: "Framing",
    description: "Solid framing that sets every remodel up for success.",
    icon: icon('<path d="M6 3v18"/><path d="M18 3v18"/><path d="M3 6h18"/><path d="M3 18h18"/>'),
  },
  {
    name: "Molding",
    description: "Trim and molding details that finish spaces cleanly.",
    icon: icon('<path d="M4 8h16v8H4z"/><path d="M8 8v3"/><path d="M12 8v4"/><path d="M16 8v3"/>'),
  },
  {
    name: "And More",
    description: "Have a project that is not on this list? Start with one call.",
    icon: icon('<path d="M12 5v14"/><path d="M5 12h14"/>'),
    href: "#contact",
  },
];
