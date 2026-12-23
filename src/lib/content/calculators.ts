export type CalculatorMeta = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  formula: string;
  example: string;
  notes: string[];
  mistakes: string[];
  relatedArticles: { category: string; slug: string }[];
  relatedCalculators: string[];
  relatedDownloads: string[];
};

export const calculators: CalculatorMeta[] = [
  {
    slug: "cable-size",
    name: "Cable Size Calculator",
    category: "electrical",
    summary:
      "Select an indicative LV cable size from load, installation method, ambient temperature, grouping, and voltage-drop limit.",
    formula:
      "Ib = P / (√3 × V × pf × η) for three-phase, or P / (V × pf × η) for single-phase. Required tabulated current = Ib / (Ca × Cg × Ci). Then upsize until voltage drop is within the selected limit.",
    example:
      "A 30 kW, 400 V, 0.85 pf, 0.92 efficiency three-phase load draws about 55.4 A. On tray at 40°C with one circuit, derating is about 0.74, so the cable needs roughly 75 A tabulated capacity before the voltage-drop check.",
    notes: [
      "Current ratings are indicative PVC copper values for clipped-direct installation and are not a substitute for IEC 60364 or local code tables.",
      "Voltage drop uses conductor resistance corrected to 70°C and ignores reactance, which is usually acceptable for small LV cables and conservative enough for a first check.",
      "Final selection must consider protective device, short-circuit rating, earth fault loop, and manufacturer data.",
    ],
    mistakes: [
      "Using motor kW as electrical input without efficiency.",
      "Ignoring grouping and ambient derating.",
      "Checking current capacity and skipping voltage drop on long runs.",
    ],
    relatedArticles: [
      { category: "electrical", slug: "how-to-size-a-cable" },
      { category: "electrical", slug: "voltage-drop-explained" },
    ],
    relatedCalculators: ["voltage-drop", "motor-current"],
    relatedDownloads: ["cable-schedule-template"],
  },
  {
    slug: "voltage-drop",
    name: "Voltage Drop Calculator",
    category: "electrical",
    summary:
      "Estimate cable voltage drop from load current, length, conductor size, material, and phase system.",
    formula:
      "Single-phase: Vd = 2 × I × L × R. Three-phase: Vd = √3 × I × L × R. Percentage drop = Vd / V × 100.",
    example:
      "55 A on a 80 m, 25 mm² copper three-phase cable at 70°C gives about 4.6 V drop on 400 V, or about 1.2%.",
    notes: [
      "R is taken from typical conductor resistance and corrected for operating temperature.",
      "Common design limits used on projects are 3% for lighting and 5% for other circuits, but the project specification governs.",
      "Long runs often need a larger cable than the current-capacity check alone.",
    ],
    mistakes: [
      "Using one-way length in a formula that already includes the 2× or √3 factor incorrectly.",
      "Mixing metres and kilometres in resistance.",
      "Checking drop at no-load voltage without stating the limit.",
    ],
    relatedArticles: [
      { category: "electrical", slug: "voltage-drop-explained" },
      { category: "electrical", slug: "how-to-size-a-cable" },
    ],
    relatedCalculators: ["cable-size", "motor-current"],
    relatedDownloads: ["cable-schedule-template"],
  },
  {
    slug: "motor-current",
    name: "Motor Current Calculator",
    category: "electrical",
    summary:
      "Calculate motor full-load current, approximate starting current, and an indicative feeder cable.",
    formula:
      "Three-phase FLC = (kW × 1000) / (√3 × V × pf × η). Single-phase FLC = (kW × 1000) / (V × pf × η).",
    example:
      "An 11 kW, 400 V motor at 0.86 pf and 0.90 efficiency draws about 20.5 A full load. DOL starting current is often around 6 × FLC.",
    notes: [
      "Nameplate current always overrides a calculated estimate.",
      "Starting method, overload setting, and cable selection depend on the motor starter and protection study.",
      "The cable suggestion uses a simplified tray installation at 40°C.",
    ],
    mistakes: [
      "Forgetting efficiency and treating shaft kW as input kW.",
      "Using DOL starting current to size the running cable.",
      "Ignoring site voltage, such as 380 V vs 415 V.",
    ],
    relatedArticles: [
      { category: "electrical", slug: "motor-full-load-current" },
      { category: "electrical", slug: "how-to-size-a-cable" },
    ],
    relatedCalculators: ["cable-size", "voltage-drop"],
    relatedDownloads: ["cable-schedule-template"],
  },
  {
    slug: "pipe-size",
    name: "Pipe Size Calculator",
    category: "plumbing",
    summary:
      "Find a preliminary water pipe size from flow and target velocity, then estimate Hazen-Williams friction loss.",
    formula:
      "A = Q / V, D = √(4A / π). Head loss uses the Hazen-Williams equation with the selected internal diameter.",
    example:
      "2.5 L/s at 1.5 m/s needs about 46 mm internal diameter, so 50 mm is the next common size. Velocity then falls slightly and friction can be checked over the run length.",
    notes: [
      "Target velocity is a design choice. Domestic cold water is often kept near 1.0–2.0 m/s to balance noise, erosion, and cost.",
      "The calculator treats DN as approximate internal diameter. Real ID depends on material and pressure class.",
      "Pumps, heaters, and long risers need a full pressure-loss calculation including fittings.",
    ],
    mistakes: [
      "Using fixture units as litres per second without converting.",
      "Selecting pipe by velocity only and ignoring residual pressure.",
      "Using steel C-factors for plastic pipe.",
    ],
    relatedArticles: [
      { category: "plumbing", slug: "pipe-sizing-basics" },
      { category: "plumbing", slug: "pump-head-calculation" },
    ],
    relatedCalculators: ["pump-head"],
    relatedDownloads: ["plumbing-pressure-test-checklist"],
  },
  {
    slug: "pump-head",
    name: "Pump Head Calculator",
    category: "plumbing",
    summary:
      "Add static lift, friction, fittings allowance, and residual pressure to estimate pump duty head and power.",
    formula:
      "H = static lift + friction + fittings + residual head. Hydraulic power = ρgQH. Shaft power = hydraulic power / efficiency.",
    example:
      "18 m static lift, 6 m friction, 10% fittings, and 150 kPa residual gives about 6 + 0.6 + 15.3 + 18 = 39.9 m total head.",
    notes: [
      "Residual pressure is converted with 9.81 kPa ≈ 1 m water.",
      "This is a duty estimate, not a pump curve selection.",
      "NPSH, minimum flow, and closed-valve head still need manufacturer data.",
    ],
    mistakes: [
      "Adding residual pressure in kPa directly as metres.",
      "Forgetting elevation of the highest outlet.",
      "Using motor efficiency instead of pump efficiency.",
    ],
    relatedArticles: [
      { category: "plumbing", slug: "pump-head-calculation" },
      { category: "fire-fighting", slug: "fire-pump-basics" },
    ],
    relatedCalculators: ["pipe-size"],
    relatedDownloads: ["pump-head-calculation-sheet"],
  },
  {
    slug: "cooling-load",
    name: "Cooling Load Calculator",
    category: "hvac",
    summary:
      "Make a preliminary cooling-load estimate from area, occupancy type, people, lighting, and equipment.",
    formula:
      "Q ≈ area × occupancy W/m² + people × 120 W + lighting + equipment. Tonnes of refrigeration = kW / 3.517.",
    example:
      "A 200 m² office at 120 W/m² is 24 kW before people and internal gains. Adding 20 people, lighting, and 3 kW of equipment raises the estimate into the 30 kW range.",
    notes: [
      "This is a rule-of-thumb estimate for early planning, not an ASHRAE heat-balance calculation.",
      "Glass, orientation, ventilation, and climate can move the real load well away from the W/m² shortcut.",
      "Airflow assumes about 10 K supply-to-room difference.",
    ],
    mistakes: [
      "Using the shortcut for equipment selection without a detailed load.",
      "Ignoring fresh-air load.",
      "Mixing square feet and square metres.",
    ],
    relatedArticles: [
      { category: "hvac", slug: "cooling-load-estimate" },
      { category: "hvac", slug: "duct-sizing-basics" },
    ],
    relatedCalculators: ["duct-size"],
    relatedDownloads: ["hvac-commissioning-checklist"],
  },
  {
    slug: "duct-size",
    name: "Duct Size Calculator",
    category: "hvac",
    summary:
      "Size a round or rectangular duct from airflow and target velocity, and report an equivalent diameter.",
    formula:
      "A = Q / V. Round D = √(4A / π). Rectangular sides come from area and aspect ratio. Equivalent diameter uses the Huebscher approximation.",
    example:
      "800 L/s at 5 m/s needs 0.16 m². That is about 451 mm round, or 566 × 283 mm at a 2:1 aspect ratio.",
    notes: [
      "Main ducts often run slower than branches. Noise-sensitive spaces need lower velocity.",
      "Equal-friction design still needs a full duct calculation after this first size.",
      "Rectangular ducts should stay within a practical aspect ratio, commonly 4:1 or less.",
    ],
    mistakes: [
      "Entering m³/h as L/s.",
      "Using face velocity of a grille as duct velocity.",
      "Ignoring insulation and available ceiling space.",
    ],
    relatedArticles: [
      { category: "hvac", slug: "duct-sizing-basics" },
      { category: "hvac", slug: "cooling-load-estimate" },
    ],
    relatedCalculators: ["cooling-load"],
    relatedDownloads: ["hvac-commissioning-checklist"],
  },
  {
    slug: "concrete-volume",
    name: "Concrete Volume Calculator",
    category: "construction",
    summary:
      "Calculate wet concrete volume, waste allowance, and a simple mix breakdown for cement, sand, and aggregate.",
    formula:
      "Wet volume = L × W × D. Dry volume ≈ wet volume × 1.54. Material volumes follow the selected mix ratio.",
    example:
      "A 5.0 × 4.0 × 0.15 m slab is 3.0 m³ wet. With 5% waste that is 3.15 m³. M20 at 1:1.5:3 then gives the cement, sand, and aggregate quantities.",
    notes: [
      "The 1.54 dry-volume factor is a common site estimate for converting wet concrete to dry materials.",
      "Ready-mix orders should follow the project mix design, not a nominal ratio.",
      "Openings, slopes, and blinding should be measured separately.",
    ],
    mistakes: [
      "Entering thickness in millimetres as metres.",
      "Forgetting waste and overbreak.",
      "Using bag counts from a nominal mix on a designed structural pour.",
    ],
    relatedArticles: [
      { category: "construction", slug: "concrete-volume-calculation" },
      { category: "qa-qc", slug: "what-is-an-itp" },
    ],
    relatedCalculators: [],
    relatedDownloads: ["concrete-pour-checklist"],
  },
];

export function getCalculator(slug: string) {
  return calculators.find((calculator) => calculator.slug === slug);
}
