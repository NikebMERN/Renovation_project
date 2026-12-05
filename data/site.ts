export const site = {
  brand: {
    prefix: "The",
    name: "Samuel",
    suffix: "SOLUTION",
    fullName: "The Samuel Solution",
  },
  owner: "Samuel Gebremeskel",
  phone: "415-940-1598",
  phoneHref: "tel:4159401598",
  website: "https://thesamuelsolution.com",
  websiteLabel: "thesamuelsolution.com",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
