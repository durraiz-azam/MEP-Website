export const standardDn = [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300];

export type PipeSizeInput = {
  flowLps: number;
  velocityMs: number;
  lengthM: number;
  hazenC: number;
};

export function calculatePipeSize(input: PipeSizeInput) {
  const flowM3s = input.flowLps / 1000;
  const area = flowM3s / input.velocityMs;
  const diameterM = Math.sqrt((4 * area) / Math.PI);
  const diameterMm = diameterM * 1000;
  const selectedDn = standardDn.find((dn) => dn >= diameterMm) ?? standardDn[standardDn.length - 1];
  const selectedD = selectedDn / 1000;
  const selectedArea = (Math.PI * selectedD ** 2) / 4;
  const actualVelocity = flowM3s / selectedArea;

  // Hazen-Williams head loss in metres of water, SI form.
  const headLoss =
    (10.67 * input.lengthM * flowM3s ** 1.852) /
    (input.hazenC ** 1.852 * selectedD ** 4.871);

  return {
    diameterMm,
    selectedDn,
    actualVelocity,
    headLoss,
    pressureDropKpa: headLoss * 9.81,
  };
}
