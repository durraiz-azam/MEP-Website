export type PumpHeadInput = {
  staticLiftM: number;
  frictionM: number;
  residualKpa: number;
  fittingsPercent: number;
  flowLps: number;
  efficiency: number;
};

export function calculatePumpHead(input: PumpHeadInput) {
  const residualM = input.residualKpa / 9.81;
  const fittingsM = input.frictionM * (input.fittingsPercent / 100);
  const totalHead = input.staticLiftM + input.frictionM + fittingsM + residualM;
  const flowM3s = input.flowLps / 1000;
  const hydraulicKw = (1000 * 9.81 * flowM3s * totalHead) / 1000;
  const shaftKw = hydraulicKw / input.efficiency;

  return {
    residualM,
    fittingsM,
    totalHead,
    hydraulicKw,
    shaftKw,
  };
}
