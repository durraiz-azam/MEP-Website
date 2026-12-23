export type ConductorMaterial = "copper" | "aluminium";
export type PhaseSystem = "1" | "3";
export type InstallMethod = "clipped" | "tray" | "conduit" | "buried";

export type CableSizeRow = {
  size: number;
  izClipped: number;
  rCopper: number;
  rAluminium: number;
};

/** Indicative Cu/Al conductor resistance at 20°C (ohm/km) and clipped-direct PVC current ratings. */
export const cableTable: CableSizeRow[] = [
  { size: 1.5, izClipped: 19.5, rCopper: 12.1, rAluminium: 18.1 },
  { size: 2.5, izClipped: 27, rCopper: 7.41, rAluminium: 12.1 },
  { size: 4, izClipped: 36, rCopper: 4.61, rAluminium: 7.41 },
  { size: 6, izClipped: 46, rCopper: 3.08, rAluminium: 4.61 },
  { size: 10, izClipped: 63, rCopper: 1.83, rAluminium: 3.08 },
  { size: 16, izClipped: 85, rCopper: 1.15, rAluminium: 1.91 },
  { size: 25, izClipped: 112, rCopper: 0.727, rAluminium: 1.2 },
  { size: 35, izClipped: 138, rCopper: 0.524, rAluminium: 0.868 },
  { size: 50, izClipped: 168, rCopper: 0.387, rAluminium: 0.641 },
  { size: 70, izClipped: 213, rCopper: 0.268, rAluminium: 0.443 },
  { size: 95, izClipped: 258, rCopper: 0.193, rAluminium: 0.32 },
  { size: 120, izClipped: 299, rCopper: 0.153, rAluminium: 0.253 },
  { size: 150, izClipped: 344, rCopper: 0.124, rAluminium: 0.206 },
  { size: 185, izClipped: 392, rCopper: 0.0991, rAluminium: 0.164 },
  { size: 240, izClipped: 461, rCopper: 0.0754, rAluminium: 0.125 },
  { size: 300, izClipped: 530, rCopper: 0.0601, rAluminium: 0.1 },
];

export const methodFactor: Record<InstallMethod, number> = {
  clipped: 1,
  tray: 0.85,
  conduit: 0.77,
  buried: 0.9,
};

export function ambientFactor(tempC: number) {
  if (tempC <= 30) return 1;
  if (tempC <= 35) return 0.94;
  if (tempC <= 40) return 0.87;
  if (tempC <= 45) return 0.79;
  if (tempC <= 50) return 0.71;
  return 0.61;
}

export function groupingFactor(circuits: number) {
  if (circuits <= 1) return 1;
  if (circuits === 2) return 0.8;
  if (circuits === 3) return 0.7;
  if (circuits <= 5) return 0.65;
  if (circuits <= 8) return 0.57;
  return 0.5;
}

export function designCurrent(options: {
  powerKw: number;
  voltage: number;
  powerFactor: number;
  efficiency: number;
  phases: PhaseSystem;
}) {
  const watts = options.powerKw * 1000;
  const denom =
    options.phases === "3"
      ? Math.sqrt(3) * options.voltage * options.powerFactor * options.efficiency
      : options.voltage * options.powerFactor * options.efficiency;
  return watts / denom;
}

export function conductorResistance(
  row: CableSizeRow,
  material: ConductorMaterial,
  tempC = 70,
) {
  const r20 = material === "copper" ? row.rCopper : row.rAluminium;
  return r20 * (1 + 0.00393 * (tempC - 20));
}

export function voltageDropVolts(options: {
  current: number;
  lengthM: number;
  resistanceOhmPerKm: number;
  phases: PhaseSystem;
}) {
  const r = options.resistanceOhmPerKm / 1000;
  const factor = options.phases === "3" ? Math.sqrt(3) : 2;
  return factor * options.current * options.lengthM * r;
}

export function findCable(size: number) {
  return cableTable.find((row) => row.size === size);
}
