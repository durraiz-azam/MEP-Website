import { calculateCableSize } from "./cable-size";
import type { ConductorMaterial, PhaseSystem } from "./cables";

export type MotorCurrentInput = {
  powerKw: number;
  voltage: number;
  powerFactor: number;
  efficiency: number;
  phases: PhaseSystem;
  lengthM: number;
  material: ConductorMaterial;
};

export function calculateMotorCurrent(input: MotorCurrentInput) {
  const flc =
    input.phases === "3"
      ? (input.powerKw * 1000) /
        (Math.sqrt(3) * input.voltage * input.powerFactor * input.efficiency)
      : (input.powerKw * 1000) /
        (input.voltage * input.powerFactor * input.efficiency);

  const dolStart = flc * 6;
  const starDeltaStart = flc * 2;
  const recommendedBreaker = flc * 1.25;

  const cable = calculateCableSize({
    powerKw: input.powerKw / input.efficiency,
    voltage: input.voltage,
    powerFactor: input.powerFactor,
    efficiency: 1,
    phases: input.phases,
    lengthM: input.lengthM,
    material: input.material,
    method: "tray",
    ambientC: 40,
    circuits: 1,
    maxDropPercent: 5,
  });

  return {
    flc,
    dolStart,
    starDeltaStart,
    recommendedBreaker,
    cable,
  };
}
