export const occupancyLoads: Record<string, number> = {
  office: 120,
  retail: 160,
  classroom: 130,
  hotel: 110,
  residential: 90,
  restaurant: 200,
};

export type CoolingLoadInput = {
  areaM2: number;
  occupancy: string;
  people: number;
  lightingWm2: number;
  equipmentKw: number;
};

export function calculateCoolingLoad(input: CoolingLoadInput) {
  const baseWm2 = occupancyLoads[input.occupancy] ?? 120;
  const fabricKw = (input.areaM2 * baseWm2) / 1000;
  const peopleKw = (input.people * 120) / 1000;
  const lightingKw = (input.areaM2 * input.lightingWm2) / 1000;
  const equipmentKw = input.equipmentKw;
  const totalKw = fabricKw + peopleKw + lightingKw + equipmentKw;
  const tons = totalKw / 3.517;
  const airflowLs = (totalKw * 1000) / (1.2 * 1.005 * 10);

  return {
    baseWm2,
    fabricKw,
    peopleKw,
    lightingKw,
    equipmentKw,
    totalKw,
    tons,
    airflowLs,
  };
}
