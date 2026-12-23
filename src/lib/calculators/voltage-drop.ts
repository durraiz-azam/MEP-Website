import {
  cableTable,
  conductorResistance,
  designCurrent,
  findCable,
  voltageDropVolts,
  type ConductorMaterial,
  type PhaseSystem,
} from "./cables";

export type VoltageDropInput = {
  powerKw: number;
  voltage: number;
  powerFactor: number;
  efficiency: number;
  phases: PhaseSystem;
  lengthM: number;
  size: number;
  material: ConductorMaterial;
  conductorTempC: number;
};

export function calculateVoltageDrop(input: VoltageDropInput) {
  const row = findCable(input.size);
  if (!row) {
    throw new Error("Unsupported cable size");
  }

  const current = designCurrent(input);
  const resistance = conductorResistance(row, input.material, input.conductorTempC);
  const dropV = voltageDropVolts({
    current,
    lengthM: input.lengthM,
    resistanceOhmPerKm: resistance,
    phases: input.phases,
  });
  const dropPercent = (dropV / input.voltage) * 100;

  return {
    current,
    resistance,
    dropV,
    dropPercent,
    receivingVoltage: input.voltage - dropV,
    table: cableTable,
  };
}
