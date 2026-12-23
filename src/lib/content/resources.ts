export const formulas = [
  {
    name: "Three-phase current",
    formula: "I = P / (√3 × V × pf × η)",
    use: "Motors and three-phase loads",
  },
  {
    name: "Single-phase current",
    formula: "I = P / (V × pf × η)",
    use: "Single-phase loads",
  },
  {
    name: "Three-phase voltage drop",
    formula: "Vd = √3 × I × L × R",
    use: "LV feeders",
  },
  {
    name: "Pipe area",
    formula: "A = Q / V",
    use: "Preliminary pipe and duct sizing",
  },
  {
    name: "Pump hydraulic power",
    formula: "P = ρgQH",
    use: "Pump duty estimate",
  },
  {
    name: "Tonnes of refrigeration",
    formula: "TR = kW / 3.517",
    use: "Cooling capacity conversion",
  },
];

export const glossary = [
  {
    term: "Design current (Ib)",
    meaning: "The current the circuit is intended to carry in normal service.",
  },
  {
    term: "Voltage drop",
    meaning: "The reduction in voltage between the origin of a circuit and the load.",
  },
  {
    term: "Full-load current",
    meaning: "The current drawn by a motor at rated output.",
  },
  {
    term: "Static head",
    meaning: "The elevation difference a pump must overcome, independent of flow.",
  },
  {
    term: "Residual pressure",
    meaning: "The pressure that must remain at the outlet after friction and lift.",
  },
  {
    term: "Cooling load",
    meaning: "The rate of heat that must be removed to hold the design indoor condition.",
  },
  {
    term: "ITP",
    meaning: "Inspection and Test Plan: the sequence of checks and records for a work package.",
  },
  {
    term: "Hold point",
    meaning: "A stage where work stops until the inspection is accepted.",
  },
];
