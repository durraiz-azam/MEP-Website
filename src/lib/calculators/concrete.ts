export const mixRatios: Record<string, { cement: number; sand: number; aggregate: number }> = {
  M10: { cement: 1, sand: 3, aggregate: 6 },
  M15: { cement: 1, sand: 2, aggregate: 4 },
  M20: { cement: 1, sand: 1.5, aggregate: 3 },
  M25: { cement: 1, sand: 1, aggregate: 2 },
};

export type ConcreteInput = {
  lengthM: number;
  widthM: number;
  depthM: number;
  wastePercent: number;
  mix: string;
};

export function calculateConcrete(input: ConcreteInput) {
  const wetVolume = input.lengthM * input.widthM * input.depthM;
  const wetWithWaste = wetVolume * (1 + input.wastePercent / 100);
  const dryVolume = wetWithWaste * 1.54;
  const ratio = mixRatios[input.mix] ?? mixRatios.M20;
  const parts = ratio.cement + ratio.sand + ratio.aggregate;
  const cementM3 = (dryVolume * ratio.cement) / parts;
  const sandM3 = (dryVolume * ratio.sand) / parts;
  const aggregateM3 = (dryVolume * ratio.aggregate) / parts;
  const cementKg = cementM3 * 1440;
  const bags = cementKg / 50;

  return {
    wetVolume,
    wetWithWaste,
    dryVolume,
    cementM3,
    sandM3,
    aggregateM3,
    cementKg,
    bags,
  };
}
