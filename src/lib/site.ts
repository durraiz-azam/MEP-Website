export const site = {
  name: "MEP Toolkit",
  shortName: "MEP Toolkit",
  tagline: "Practical calculators, guides, and site resources for building services engineers.",
  description:
    "Free MEP and building services engineering calculators, design guides, checklists, and downloadable templates for electrical, HVAC, plumbing, fire, and site teams.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@meptoolkit.example",
};

export const nav = [
  { href: "/calculators", label: "Calculators" },
  { href: "/articles", label: "Articles" },
  { href: "/downloads", label: "Downloads" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
] as const;
