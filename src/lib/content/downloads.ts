export type DownloadItem = {
  slug: string;
  title: string;
  description: string;
  category: string;
  file: string;
  format: string;
};

export const downloads: DownloadItem[] = [
  {
    slug: "cable-schedule-template",
    title: "Cable Schedule Template",
    description: "Track feeder, size, length, protection, and voltage drop in one sheet.",
    category: "electrical",
    file: "/downloads/cable-schedule-template.csv",
    format: "CSV",
  },
  {
    slug: "electrical-inspection-checklist",
    title: "Electrical Inspection Checklist",
    description: "Site checklist for containment, terminations, labelling, and test readiness.",
    category: "electrical",
    file: "/downloads/electrical-inspection-checklist.csv",
    format: "CSV",
  },
  {
    slug: "plumbing-pressure-test-checklist",
    title: "Plumbing Pressure Test Checklist",
    description: "Hold points for flushing, pressure testing, and reinstatement of water systems.",
    category: "plumbing",
    file: "/downloads/plumbing-pressure-test-checklist.csv",
    format: "CSV",
  },
  {
    slug: "pump-head-calculation-sheet",
    title: "Pump Head Calculation Sheet",
    description: "Record static lift, friction, residual pressure, and selected duty.",
    category: "plumbing",
    file: "/downloads/pump-head-calculation-sheet.csv",
    format: "CSV",
  },
  {
    slug: "hvac-commissioning-checklist",
    title: "HVAC Commissioning Checklist",
    description: "Pre-commissioning and functional checks for AHUs, FCUs, and air systems.",
    category: "hvac",
    file: "/downloads/hvac-commissioning-checklist.csv",
    format: "CSV",
  },
  {
    slug: "fire-pump-weekly-checklist",
    title: "Fire Pump Weekly Checklist",
    description: "Weekly inspection items for diesel and electric fire pump sets.",
    category: "fire-fighting",
    file: "/downloads/fire-pump-weekly-checklist.csv",
    format: "CSV",
  },
  {
    slug: "concrete-pour-checklist",
    title: "Concrete Pour Checklist",
    description: "Pre-pour hold points for formwork, rebar, embeds, and curing.",
    category: "construction",
    file: "/downloads/concrete-pour-checklist.csv",
    format: "CSV",
  },
  {
    slug: "qaqc-itp-template",
    title: "QA/QC ITP Template",
    description: "Simple inspection and test plan with hold, witness, and review points.",
    category: "qa-qc",
    file: "/downloads/qaqc-itp-template.csv",
    format: "CSV",
  },
];

export function getDownload(slug: string) {
  return downloads.find((item) => item.slug === slug);
}
