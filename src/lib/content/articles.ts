export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  readingMinutes: number;
  relatedCalculators: string[];
  relatedDownloads: string[];
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
};

export const articles: Article[] = [
  {
    slug: "how-to-size-a-cable",
    category: "electrical",
    title: "How to Size a Low-Voltage Cable",
    description:
      "A practical sequence for choosing an LV cable: design current, derating, voltage drop, and protection.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 8,
    relatedCalculators: ["cable-size", "voltage-drop", "motor-current"],
    relatedDownloads: ["cable-schedule-template"],
    sections: [
      {
        heading: "Start with the real load",
        paragraphs: [
          "Cable sizing begins with design current, not with a guess from a similar job. Convert the connected load to current using voltage, phase, power factor, and efficiency. A motor nameplate in kW is shaft output, so the electrical input is higher once efficiency is applied.",
          "If the load is intermittent or diversified, use the design current the protection and the specification actually require. Oversizing every feeder hides poor load data and makes containment harder.",
        ],
      },
      {
        heading: "Derate before you pick a size",
        paragraphs: [
          "A cable only carries its tabulated current under the reference installation. Ambient temperature, grouping, and installation method all reduce usable capacity. A 25 mm² cable that looks fine clipped to a wall can be undersized once it shares a conduit with other circuits in a hot plant room.",
          "Apply the correction factors first, then choose the smallest cable whose installed capacity is at least the design current. After that, check voltage drop. Long runs often need a larger cable than the thermal check alone.",
        ],
      },
      {
        heading: "Finish with protection and records",
        paragraphs: [
          "The protective device must carry the design current, disconnect faults in the required time, and coordinate with the cable. Earth fault loop, short-circuit withstand, and termination sizes still need a project check.",
          "Record the selected size, length, protection, and voltage drop on a cable schedule. That schedule is what site and QA teams actually inspect against.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is current capacity enough to size a cable?",
        answer:
          "No. Current capacity is only the first gate. Voltage drop, protection, and installation conditions often control the final size.",
      },
      {
        question: "Should I use copper or aluminium tables?",
        answer:
          "Use the table that matches the conductor material, insulation, and installation method. Mixing copper ratings with aluminium cable is a common site error.",
      },
    ],
  },
  {
    slug: "voltage-drop-explained",
    category: "electrical",
    title: "Voltage Drop Explained for Site Engineers",
    description:
      "What voltage drop means, how to calculate it, and why long feeders fail inspection even when the cable is thermally adequate.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 7,
    relatedCalculators: ["voltage-drop", "cable-size"],
    relatedDownloads: ["cable-schedule-template"],
    sections: [
      {
        heading: "Why voltage drop matters",
        paragraphs: [
          "Voltage drop is the voltage lost along the cable while current is flowing. Motors, lighting, and controls all have a usable voltage window. A feeder that is thermally safe can still leave a pump or AHU below its required voltage at the far end.",
          "Specifications usually set a percentage limit from the origin of the installation to the load. Lighting is often tighter than power. Always use the project limit, not a remembered rule of thumb.",
        ],
      },
      {
        heading: "The calculation in practice",
        paragraphs: [
          "For a first check, voltage drop depends on current, route length, conductor resistance, and whether the circuit is single-phase or three-phase. Resistance rises with temperature, so a cable at operating temperature drops more voltage than a cold cable.",
          "Measure the actual route, including vertical rises, not the straight-line drawing length. Then compare the percentage drop with the limit and upsize if needed.",
        ],
      },
      {
        heading: "What to record",
        paragraphs: [
          "A useful voltage-drop record states the load current, length, size, material, assumed temperature, calculated drop, and the limit used. That is enough for a reviewer to repeat the check.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I use one-way or return length?",
        answer:
          "Use the one-way route length if the formula already includes the 2× factor for single-phase or the √3 factor for three-phase.",
      },
      {
        question: "Can I ignore reactance?",
        answer:
          "For small LV cables a resistance-only check is often acceptable as a first estimate. Larger cables and tighter limits need impedance data.",
      },
    ],
  },
  {
    slug: "motor-full-load-current",
    category: "electrical",
    title: "How to Calculate Motor Full-Load Current",
    description:
      "Convert motor kW into full-load current and understand what that number does and does not tell you about starting and cable size.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: ["motor-current", "cable-size"],
    relatedDownloads: ["cable-schedule-template", "electrical-inspection-checklist"],
    sections: [
      {
        heading: "Full-load current is a running value",
        paragraphs: [
          "Full-load current is the current a motor draws at rated output. It depends on power, voltage, power factor, and efficiency. If a nameplate current is available, use it. Calculated current is for early design and for checking incomplete data.",
          "Three-phase current is lower than single-phase current for the same power because the √3 factor and line voltage share the load.",
        ],
      },
      {
        heading: "Starting current is a different problem",
        paragraphs: [
          "DOL starting current can be several times full-load current for a short time. That affects the starter, protection, and voltage dip, not the continuous cable rating in the same way. Star-delta, soft starters, and VFDs change the starting profile.",
          "Size the running cable from design current and voltage drop. Size the starter and protection from the motor data and the selected starting method.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why is calculated current different from the nameplate?",
        answer:
          "Assumed power factor and efficiency rarely match the tested motor exactly. The nameplate is the better running-current value.",
      },
    ],
  },
  {
    slug: "pipe-sizing-basics",
    category: "plumbing",
    title: "Pipe Sizing Basics for Water Supply",
    description:
      "Use flow and velocity to get a first pipe size, then check friction and residual pressure before freezing the design.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 7,
    relatedCalculators: ["pipe-size", "pump-head"],
    relatedDownloads: ["plumbing-pressure-test-checklist"],
    sections: [
      {
        heading: "Flow first, then velocity",
        paragraphs: [
          "Pipe size starts with design flow. Fixture units, occupancy, and simultaneous demand produce that flow. Once flow is known, a target velocity gives a required area and diameter.",
          "Velocity is a compromise. High velocity saves material and increases noise, erosion, and pressure loss. Low velocity costs more and can encourage sediment in some systems.",
        ],
      },
      {
        heading: "Then prove the pressure",
        paragraphs: [
          "A pipe that looks right on velocity can still starve the top floor if friction and elevation were ignored. Check residual pressure at the most remote outlet after static lift and friction.",
          "Material matters. The same DN in PPR, copper, and steel does not have the same internal diameter or roughness.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I size a pipe from velocity alone?",
        answer:
          "Velocity gives a first size. The design is not complete until residual pressure and noise limits are checked.",
      },
    ],
  },
  {
    slug: "pump-head-calculation",
    category: "plumbing",
    title: "How to Calculate Pump Head",
    description:
      "Build pump head from static lift, friction, fittings, and residual pressure, then convert that duty into approximate power.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 7,
    relatedCalculators: ["pump-head", "pipe-size"],
    relatedDownloads: ["pump-head-calculation-sheet"],
    sections: [
      {
        heading: "Head is more than tank height",
        paragraphs: [
          "Static lift is only the elevation the water must gain. The pump also has to overcome pipe friction, fittings, valves, heat exchangers, and the residual pressure required at the outlet.",
          "Write each term in metres of water. Convert kPa with 9.81 kPa per metre. Mixing metres and bar is a common calculation error.",
        ],
      },
      {
        heading: "Duty point, then the curve",
        paragraphs: [
          "Flow and total head define the duty point. The selected pump must deliver that flow at that head on its curve, with acceptable efficiency and NPSH. A calculated head is not a pump model.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should fittings be calculated one by one?",
        answer:
          "A detailed design should. For an early estimate, a percentage allowance on straight-pipe friction is common, then it should be replaced with equivalent lengths.",
      },
    ],
  },
  {
    slug: "cooling-load-estimate",
    category: "hvac",
    title: "Preliminary Cooling Load Estimate",
    description:
      "When a W/m² cooling estimate is useful, what it includes, and why it cannot replace a full load calculation.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: ["cooling-load", "duct-size"],
    relatedDownloads: ["hvac-commissioning-checklist"],
    sections: [
      {
        heading: "Use it for early planning",
        paragraphs: [
          "A cooling-load shortcut helps with early plant-space, shaft, and budget discussions. Occupancy type, area, people, lighting, and equipment give a first kW and TR figure.",
          "It is not a substitute for a room-by-room calculation. Glass, orientation, infiltration, and fresh air can dominate the real load.",
        ],
      },
      {
        heading: "Turn load into airflow carefully",
        paragraphs: [
          "Once sensible load is estimated, airflow depends on the supply-to-room temperature difference. A 10 K assumption is common for a first check, but the selected coil and diffuser strategy may use a different delta-T.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I buy chillers from a W/m² estimate?",
        answer:
          "No. Use the estimate for planning, then complete a proper load calculation before equipment selection.",
      },
    ],
  },
  {
    slug: "duct-sizing-basics",
    category: "hvac",
    title: "Duct Sizing Basics",
    description:
      "Size ducts from airflow and velocity, choose round or rectangular, and know when a full pressure calculation is still required.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: ["duct-size", "cooling-load"],
    relatedDownloads: ["hvac-commissioning-checklist"],
    sections: [
      {
        heading: "Airflow and velocity set the area",
        paragraphs: [
          "Duct area is airflow divided by velocity. Higher velocity makes smaller ducts and more noise and fan energy. Main ducts, branches, and final run-outs usually use different velocity limits.",
          "Round duct is efficient. Rectangular duct is used where ceiling space is tight. Keep the aspect ratio reasonable or the equivalent diameter and pressure loss suffer.",
        ],
      },
      {
        heading: "Then balance the system",
        paragraphs: [
          "A velocity size is a starting point. Equal friction, index-leg pressure, fittings, and balancing dampers still decide whether the fan duty is right.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is L/s the same as CFM?",
        answer:
          "No. Convert units before sizing. Mixing CFM and L/s will produce a duct that is wildly wrong.",
      },
    ],
  },
  {
    slug: "fire-pump-basics",
    category: "fire-fighting",
    title: "Fire Pump Basics for Building Services Teams",
    description:
      "What a fire pump set is expected to do, which records matter, and why weekly checks are part of the system, not paperwork.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: ["pump-head"],
    relatedDownloads: ["fire-pump-weekly-checklist"],
    sections: [
      {
        heading: "Duty is life-safety, not convenience",
        paragraphs: [
          "A fire pump must deliver the required flow and pressure when the normal water supply cannot. Electric and diesel sets, jockey pumps, controllers, and the water source all form one system.",
          "The hydraulic design still starts with flow and head, but the acceptance criteria, redundancy, and supervision are stricter than a domestic booster set.",
        ],
      },
      {
        heading: "Inspection is part of reliability",
        paragraphs: [
          "Weekly checks catch closed valves, failed batteries, low fuel, and controller faults before an incident. Keep the checklist with the pump-room log.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a domestic pump calculation be reused for a fire pump?",
        answer:
          "The head arithmetic is similar. The codes, listing, duration, and supervision requirements are not.",
      },
    ],
  },
  {
    slug: "concrete-volume-calculation",
    category: "construction",
    title: "How to Calculate Concrete Volume",
    description:
      "Measure wet concrete volume, add waste, and convert to a simple material breakdown without confusing millimetres and metres.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 5,
    relatedCalculators: ["concrete-volume"],
    relatedDownloads: ["concrete-pour-checklist"],
    sections: [
      {
        heading: "Measure the pour, not the drawing title",
        paragraphs: [
          "Volume is length times width times thickness, all in metres. A 150 mm slab is 0.15 m thick. That single unit error is the most common takeoff mistake.",
          "Add waste for overbreak, pump loss, and uneven blinding. Then, if you are batching on site, convert wet volume to dry materials with a mix ratio. Ready-mix should follow the approved mix design.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why multiply by 1.54?",
        answer:
          "Dry materials occupy more volume than compacted wet concrete. 1.54 is a common estimating factor, not a laboratory result for every mix.",
      },
    ],
  },
  {
    slug: "what-is-an-itp",
    category: "qa-qc",
    title: "What Is an Inspection and Test Plan?",
    description:
      "How an ITP turns a method statement into hold points, witness points, and records that site teams can actually close.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: [],
    relatedDownloads: ["qaqc-itp-template", "concrete-pour-checklist"],
    sections: [
      {
        heading: "An ITP is a sequence of checks",
        paragraphs: [
          "An inspection and test plan lists the activities, acceptance criteria, documents, and inspection points for a work package. Hold points stop the work until the check is accepted. Witness points invite the reviewer to attend.",
          "A useful ITP matches the method statement. If the method says the pressure test happens after flushing, the ITP should show that order.",
        ],
      },
      {
        heading: "Close it with records",
        paragraphs: [
          "Each point needs a record: checklist, test sheet, photo, or certificate. An ITP that cannot be closed is just a table.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is an ITP the same as a checklist?",
        answer:
          "No. A checklist is one record. The ITP decides when that checklist is used and who must accept it.",
      },
    ],
  },
  {
    slug: "site-commissioning-sequence",
    category: "site-engineering",
    title: "A Practical Commissioning Sequence",
    description:
      "Why installation, pre-commissioning, testing, and commissioning are different stages, and what usually goes wrong when they are mixed.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: [],
    relatedDownloads: [
      "electrical-inspection-checklist",
      "hvac-commissioning-checklist",
      "plumbing-pressure-test-checklist",
    ],
    sections: [
      {
        heading: "Do not commission unfinished work",
        paragraphs: [
          "Commissioning proves that a completed system works as intended. It cannot rescue missing labels, open ends, or untested cables. Pre-commissioning checks installation completeness first.",
          "A clean sequence is: install, inspect, static test, energise or fill, functional test, then integrated commissioning. Skipping a stage creates repeat visits and failed witness tests.",
        ],
      },
    ],
    faqs: [
      {
        question: "Who owns commissioning records?",
        answer:
          "The contractor produces them, QA reviews them, and the client or consultant accepts them against the specification.",
      },
    ],
  },
  {
    slug: "solar-inverter-basics",
    category: "solar",
    title: "Solar Inverter Basics for MEP Teams",
    description:
      "What the inverter does in a building PV system, which interfaces matter to electrical design, and why net metering is a utility process as well as a technical one.",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 6,
    relatedCalculators: ["cable-size", "voltage-drop"],
    relatedDownloads: ["electrical-inspection-checklist"],
    sections: [
      {
        heading: "The inverter is the grid interface",
        paragraphs: [
          "PV modules produce DC. The inverter converts that to AC at the building voltage and frequency, and it must disconnect when the grid is unsafe. Protection, isolation, and cable sizing on the AC side still follow electrical rules.",
          "String design, DC cable voltage drop, and roof access are part of the same package. Treat the inverter schedule like any other major electrical equipment schedule.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does net metering change cable sizing?",
        answer:
          "Export and import currents still have to be carried safely. The utility agreement affects metering and protection settings more than the basic cable checks.",
      },
    ],
  },
];

export function getArticle(category: string, slug: string) {
  return articles.find((article) => article.category === category && article.slug === slug);
}

export function getArticlesByCategory(category: string) {
  return articles.filter((article) => article.category === category);
}
