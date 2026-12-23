import { calculateCableSize } from "../src/lib/calculators/cable-size";
import { calculateConcrete } from "../src/lib/calculators/concrete";
import { calculateCoolingLoad } from "../src/lib/calculators/cooling-load";
import { calculateDuctSize } from "../src/lib/calculators/duct-size";
import { calculateMotorCurrent } from "../src/lib/calculators/motor-current";
import { calculatePipeSize } from "../src/lib/calculators/pipe-size";
import { calculatePumpHead } from "../src/lib/calculators/pump-head";
import { calculateVoltageDrop } from "../src/lib/calculators/voltage-drop";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

function close(actual: number, expected: number, tolerance: number, label: string) {
  assert(Math.abs(actual - expected) <= tolerance, `${label}: expected ${expected}, got ${actual}`);
}

const cable = calculateCableSize({
  powerKw: 30,
  voltage: 400,
  powerFactor: 0.85,
  efficiency: 0.92,
  phases: "3",
  lengthM: 80,
  material: "copper",
  method: "tray",
  ambientC: 40,
  circuits: 1,
  maxDropPercent: 5,
});
assert(cable.current > 50 && cable.current < 60, "cable design current out of range");
assert(cable.selectedSize >= 16, "cable size too small");

const drop = calculateVoltageDrop({
  powerKw: 30,
  voltage: 400,
  powerFactor: 0.85,
  efficiency: 1,
  phases: "3",
  lengthM: 80,
  size: 25,
  material: "copper",
  conductorTempC: 70,
});
assert(drop.dropPercent > 0 && drop.dropPercent < 5, "voltage drop out of range");

const motor = calculateMotorCurrent({
  powerKw: 11,
  voltage: 400,
  powerFactor: 0.86,
  efficiency: 0.9,
  phases: "3",
  lengthM: 40,
  material: "copper",
});
close(motor.flc, 20.52, 0.4, "motor FLC");

const pipe = calculatePipeSize({
  flowLps: 2.5,
  velocityMs: 1.5,
  lengthM: 40,
  hazenC: 140,
});
assert(pipe.selectedDn === 50, `pipe DN expected 50, got ${pipe.selectedDn}`);

const pump = calculatePumpHead({
  staticLiftM: 18,
  frictionM: 6,
  residualKpa: 150,
  fittingsPercent: 10,
  flowLps: 4,
  efficiency: 0.7,
});
close(pump.totalHead, 39.89, 0.2, "pump head");

const cooling = calculateCoolingLoad({
  areaM2: 200,
  occupancy: "office",
  people: 20,
  lightingWm2: 10,
  equipmentKw: 3,
});
close(cooling.totalKw, 31.4, 0.2, "cooling load");

const duct = calculateDuctSize({
  airflowLs: 800,
  velocityMs: 5,
  aspectRatio: 2,
});
close(duct.roundDiameterMm, 451, 5, "duct diameter");

const concrete = calculateConcrete({
  lengthM: 5,
  widthM: 4,
  depthM: 0.15,
  wastePercent: 5,
  mix: "M20",
});
close(concrete.wetVolume, 3, 0.001, "concrete volume");

console.log("All calculator checks passed.");
