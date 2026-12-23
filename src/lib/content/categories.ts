export type Category = {
  slug: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "electrical",
    name: "Electrical",
    description: "Cable sizing, voltage drop, motors, protection, and testing.",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    description: "Water supply, pipe sizing, pumps, tanks, and drainage.",
  },
  {
    slug: "hvac",
    name: "HVAC",
    description: "Cooling load, ducts, ventilation, and equipment selection.",
  },
  {
    slug: "fire-fighting",
    name: "Fire Fighting",
    description: "Fire pumps, tanks, hydrants, sprinklers, and alarm basics.",
  },
  {
    slug: "site-engineering",
    name: "Site Engineering",
    description: "Supervision, inspection, testing, and commissioning notes.",
  },
  {
    slug: "construction",
    name: "Construction",
    description: "Concrete, steel, BOQ, estimation, and quantity takeoff.",
  },
  {
    slug: "qa-qc",
    name: "QA/QC",
    description: "ITPs, method statements, checklists, and quality records.",
  },
  {
    slug: "solar",
    name: "Solar",
    description: "PV systems, inverters, batteries, and net metering notes.",
  },
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
