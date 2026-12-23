import {
  ambientFactor,
  cableTable,
  conductorResistance,
  designCurrent,
  groupingFactor,
  methodFactor,
  voltageDropVolts,
  type ConductorMaterial,
  type InstallMethod,
  type PhaseSystem,
} from "./cables";

export type CableSizeInput = {
  powerKw: number;
  voltage: number;
  powerFactor: number;
  efficiency: number;
  phases: PhaseSystem;
  lengthM: number;
  material: ConductorMaterial;
  method: InstallMethod;
  ambientC: number;
  circuits: number;
  maxDropPercent: number;
};

export function calculateCableSize(input: CableSizeInput) {
  const current = designCurrent(input);
  const ca = ambientFactor(input.ambientC);
  const cg = groupingFactor(input.circuits);
  const ci = methodFactor[input.method];
  const derating = ca * cg * ci;
  const requiredIz = current / derating;

  let selected = cableTable[cableTable.length - 1];
  let dropPercent = Infinity;
  let dropV = Infinity;
  let izInstalled = 0;

  for (const row of cableTable) {
    const iz = row.izClipped * derating;
    if (iz < current) continue;

    const resistance = conductorResistance(row, input.material, 70);
    const vd = voltageDropVolts({
      current,
      lengthM: input.lengthM,
      resistanceOhmPerKm: resistance,
      phases: input.phases,
    });
    const pct = (vd / input.voltage) * 100;
    selected = row;
    dropV = vd;
    dropPercent = pct;
    izInstalled = iz;
    if (pct <= input.maxDropPercent) break;
  }

  return {
    current,
    ca,
    cg,
    ci,
    derating,
    requiredIz,
    selectedSize: selected.size,
    tabulatedIz: selected.izClipped,
    izInstalled,
    dropV,
    dropPercent,
    meetsDrop: dropPercent <= input.maxDropPercent,
  };
}
