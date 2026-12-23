export type DuctSizeInput = {
  airflowLs: number;
  velocityMs: number;
  aspectRatio: number;
};

export function calculateDuctSize(input: DuctSizeInput) {
  const flowM3s = input.airflowLs / 1000;
  const area = flowM3s / input.velocityMs;
  const roundDiameterMm = Math.sqrt((4 * area) / Math.PI) * 1000;
  const heightMm = Math.sqrt(area / input.aspectRatio) * 1000;
  const widthMm = heightMm * input.aspectRatio;
  const equivalentDiameterMm =
    1.3 * ((widthMm * heightMm) ** 0.625) / (widthMm + heightMm) ** 0.25;

  return {
    area,
    roundDiameterMm,
    widthMm,
    heightMm,
    equivalentDiameterMm,
  };
}
