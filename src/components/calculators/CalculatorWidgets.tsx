"use client";

import { useMemo, useState, type ReactNode } from "react";
import { calculateCableSize } from "@/lib/calculators/cable-size";
import { calculateConcrete } from "@/lib/calculators/concrete";
import { calculateCoolingLoad, occupancyLoads } from "@/lib/calculators/cooling-load";
import { calculateDuctSize } from "@/lib/calculators/duct-size";
import { calculateMotorCurrent } from "@/lib/calculators/motor-current";
import { calculatePipeSize } from "@/lib/calculators/pipe-size";
import { calculatePumpHead } from "@/lib/calculators/pump-head";
import { calculateVoltageDrop } from "@/lib/calculators/voltage-drop";
import { cableTable, type ConductorMaterial, type InstallMethod, type PhaseSystem } from "@/lib/calculators/cables";
import { Field, NumberInput, ResultGrid, SelectInput, formatNumber } from "./fields";

function Panel({ children }: { children: ReactNode }) {
  return <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">{children}</div>;
}

function FormCard({ children }: { children: ReactNode }) {
  return <div className="space-y-4 rounded-2xl border border-line bg-card p-5">{children}</div>;
}

function ResultCard({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-line bg-card p-5">{children}</div>;
}

export function CableSizeWidget() {
  const [powerKw, setPowerKw] = useState(30);
  const [voltage, setVoltage] = useState(400);
  const [powerFactor, setPowerFactor] = useState(0.85);
  const [efficiency, setEfficiency] = useState(0.92);
  const [phases, setPhases] = useState<PhaseSystem>("3");
  const [lengthM, setLengthM] = useState(80);
  const [material, setMaterial] = useState<ConductorMaterial>("copper");
  const [method, setMethod] = useState<InstallMethod>("tray");
  const [ambientC, setAmbientC] = useState(40);
  const [circuits, setCircuits] = useState(1);
  const [maxDropPercent, setMaxDropPercent] = useState(5);

  const result = useMemo(
    () =>
      calculateCableSize({
        powerKw,
        voltage,
        powerFactor,
        efficiency,
        phases,
        lengthM,
        material,
        method,
        ambientC,
        circuits,
        maxDropPercent,
      }),
    [powerKw, voltage, powerFactor, efficiency, phases, lengthM, material, method, ambientC, circuits, maxDropPercent],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Load (kW)">
          <NumberInput value={powerKw} onChange={setPowerKw} min={0} />
        </Field>
        <Field label="Voltage (V)">
          <NumberInput value={voltage} onChange={setVoltage} min={1} />
        </Field>
        <Field label="Power factor">
          <NumberInput value={powerFactor} onChange={setPowerFactor} min={0.1} />
        </Field>
        <Field label="Efficiency">
          <NumberInput value={efficiency} onChange={setEfficiency} min={0.1} />
        </Field>
        <Field label="System">
          <SelectInput
            value={phases}
            onChange={(value) => setPhases(value as PhaseSystem)}
            options={[
              { value: "3", label: "Three-phase" },
              { value: "1", label: "Single-phase" },
            ]}
          />
        </Field>
        <Field label="Route length (m)">
          <NumberInput value={lengthM} onChange={setLengthM} min={0} />
        </Field>
        <Field label="Conductor">
          <SelectInput
            value={material}
            onChange={(value) => setMaterial(value as ConductorMaterial)}
            options={[
              { value: "copper", label: "Copper" },
              { value: "aluminium", label: "Aluminium" },
            ]}
          />
        </Field>
        <Field label="Installation">
          <SelectInput
            value={method}
            onChange={(value) => setMethod(value as InstallMethod)}
            options={[
              { value: "clipped", label: "Clipped direct" },
              { value: "tray", label: "Tray" },
              { value: "conduit", label: "Conduit" },
              { value: "buried", label: "Buried" },
            ]}
          />
        </Field>
        <Field label="Ambient temperature (°C)">
          <NumberInput value={ambientC} onChange={setAmbientC} />
        </Field>
        <Field label="Grouped circuits">
          <NumberInput value={circuits} onChange={setCircuits} min={1} step="1" />
        </Field>
        <Field label="Voltage-drop limit (%)">
          <NumberInput value={maxDropPercent} onChange={setMaxDropPercent} min={0.5} />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Design current", value: `${formatNumber(result.current)} A` },
            { label: "Derating factor", value: formatNumber(result.derating, 3) },
            { label: "Selected size", value: `${result.selectedSize} mm²` },
            { label: "Installed capacity", value: `${formatNumber(result.izInstalled)} A` },
            { label: "Voltage drop", value: `${formatNumber(result.dropV)} V` },
            { label: "Voltage drop", value: `${formatNumber(result.dropPercent)} %` },
          ]}
        />
        <p className="mt-4 text-sm text-muted">
          {result.meetsDrop
            ? "The selected cable meets the current and voltage-drop checks used by this tool."
            : "Even the largest tabulated size does not meet the voltage-drop limit. Review length, voltage, or the limit."}
        </p>
      </ResultCard>
    </Panel>
  );
}

export function VoltageDropWidget() {
  const [powerKw, setPowerKw] = useState(30);
  const [voltage, setVoltage] = useState(400);
  const [powerFactor, setPowerFactor] = useState(0.85);
  const [efficiency, setEfficiency] = useState(1);
  const [phases, setPhases] = useState<PhaseSystem>("3");
  const [lengthM, setLengthM] = useState(80);
  const [size, setSize] = useState(25);
  const [material, setMaterial] = useState<ConductorMaterial>("copper");
  const [conductorTempC, setConductorTempC] = useState(70);

  const result = useMemo(
    () =>
      calculateVoltageDrop({
        powerKw,
        voltage,
        powerFactor,
        efficiency,
        phases,
        lengthM,
        size,
        material,
        conductorTempC,
      }),
    [powerKw, voltage, powerFactor, efficiency, phases, lengthM, size, material, conductorTempC],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Load (kW)">
          <NumberInput value={powerKw} onChange={setPowerKw} min={0} />
        </Field>
        <Field label="Voltage (V)">
          <NumberInput value={voltage} onChange={setVoltage} min={1} />
        </Field>
        <Field label="Power factor">
          <NumberInput value={powerFactor} onChange={setPowerFactor} min={0.1} />
        </Field>
        <Field label="Efficiency">
          <NumberInput value={efficiency} onChange={setEfficiency} min={0.1} />
        </Field>
        <Field label="System">
          <SelectInput
            value={phases}
            onChange={(value) => setPhases(value as PhaseSystem)}
            options={[
              { value: "3", label: "Three-phase" },
              { value: "1", label: "Single-phase" },
            ]}
          />
        </Field>
        <Field label="Route length (m)">
          <NumberInput value={lengthM} onChange={setLengthM} min={0} />
        </Field>
        <Field label="Cable size (mm²)">
          <SelectInput
            value={String(size)}
            onChange={(value) => setSize(Number(value))}
            options={cableTable.map((row) => ({ value: String(row.size), label: `${row.size} mm²` }))}
          />
        </Field>
        <Field label="Conductor">
          <SelectInput
            value={material}
            onChange={(value) => setMaterial(value as ConductorMaterial)}
            options={[
              { value: "copper", label: "Copper" },
              { value: "aluminium", label: "Aluminium" },
            ]}
          />
        </Field>
        <Field label="Conductor temperature (°C)">
          <NumberInput value={conductorTempC} onChange={setConductorTempC} />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Design current", value: `${formatNumber(result.current)} A` },
            { label: "Resistance", value: `${formatNumber(result.resistance, 3)} Ω/km` },
            { label: "Voltage drop", value: `${formatNumber(result.dropV)} V` },
            { label: "Voltage drop", value: `${formatNumber(result.dropPercent)} %` },
            { label: "Receiving voltage", value: `${formatNumber(result.receivingVoltage)} V` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function MotorCurrentWidget() {
  const [powerKw, setPowerKw] = useState(11);
  const [voltage, setVoltage] = useState(400);
  const [powerFactor, setPowerFactor] = useState(0.86);
  const [efficiency, setEfficiency] = useState(0.9);
  const [phases, setPhases] = useState<PhaseSystem>("3");
  const [lengthM, setLengthM] = useState(40);
  const [material, setMaterial] = useState<ConductorMaterial>("copper");

  const result = useMemo(
    () =>
      calculateMotorCurrent({
        powerKw,
        voltage,
        powerFactor,
        efficiency,
        phases,
        lengthM,
        material,
      }),
    [powerKw, voltage, powerFactor, efficiency, phases, lengthM, material],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Motor power (kW)">
          <NumberInput value={powerKw} onChange={setPowerKw} min={0} />
        </Field>
        <Field label="Voltage (V)">
          <NumberInput value={voltage} onChange={setVoltage} min={1} />
        </Field>
        <Field label="Power factor">
          <NumberInput value={powerFactor} onChange={setPowerFactor} min={0.1} />
        </Field>
        <Field label="Efficiency">
          <NumberInput value={efficiency} onChange={setEfficiency} min={0.1} />
        </Field>
        <Field label="System">
          <SelectInput
            value={phases}
            onChange={(value) => setPhases(value as PhaseSystem)}
            options={[
              { value: "3", label: "Three-phase" },
              { value: "1", label: "Single-phase" },
            ]}
          />
        </Field>
        <Field label="Feeder length (m)">
          <NumberInput value={lengthM} onChange={setLengthM} min={0} />
        </Field>
        <Field label="Conductor">
          <SelectInput
            value={material}
            onChange={(value) => setMaterial(value as ConductorMaterial)}
            options={[
              { value: "copper", label: "Copper" },
              { value: "aluminium", label: "Aluminium" },
            ]}
          />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Full-load current", value: `${formatNumber(result.flc)} A` },
            { label: "Approx. DOL start", value: `${formatNumber(result.dolStart)} A` },
            { label: "Approx. star-delta start", value: `${formatNumber(result.starDeltaStart)} A` },
            { label: "Guide breaker rating", value: `${formatNumber(result.recommendedBreaker)} A` },
            { label: "Indicative cable", value: `${result.cable.selectedSize} mm²` },
            { label: "Feeder voltage drop", value: `${formatNumber(result.cable.dropPercent)} %` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function PipeSizeWidget() {
  const [flowLps, setFlowLps] = useState(2.5);
  const [velocityMs, setVelocityMs] = useState(1.5);
  const [lengthM, setLengthM] = useState(40);
  const [hazenC, setHazenC] = useState(140);

  const result = useMemo(
    () => calculatePipeSize({ flowLps, velocityMs, lengthM, hazenC }),
    [flowLps, velocityMs, lengthM, hazenC],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Flow (L/s)">
          <NumberInput value={flowLps} onChange={setFlowLps} min={0} />
        </Field>
        <Field label="Target velocity (m/s)">
          <NumberInput value={velocityMs} onChange={setVelocityMs} min={0.1} />
        </Field>
        <Field label="Pipe length (m)">
          <NumberInput value={lengthM} onChange={setLengthM} min={0} />
        </Field>
        <Field label="Hazen-Williams C">
          <NumberInput value={hazenC} onChange={setHazenC} min={50} />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Required ID", value: `${formatNumber(result.diameterMm)} mm` },
            { label: "Suggested DN", value: `${result.selectedDn}` },
            { label: "Actual velocity", value: `${formatNumber(result.actualVelocity)} m/s` },
            { label: "Friction loss", value: `${formatNumber(result.headLoss)} m` },
            { label: "Pressure drop", value: `${formatNumber(result.pressureDropKpa)} kPa` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function PumpHeadWidget() {
  const [staticLiftM, setStaticLiftM] = useState(18);
  const [frictionM, setFrictionM] = useState(6);
  const [residualKpa, setResidualKpa] = useState(150);
  const [fittingsPercent, setFittingsPercent] = useState(10);
  const [flowLps, setFlowLps] = useState(4);
  const [efficiency, setEfficiency] = useState(0.7);

  const result = useMemo(
    () =>
      calculatePumpHead({
        staticLiftM,
        frictionM,
        residualKpa,
        fittingsPercent,
        flowLps,
        efficiency,
      }),
    [staticLiftM, frictionM, residualKpa, fittingsPercent, flowLps, efficiency],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Static lift (m)">
          <NumberInput value={staticLiftM} onChange={setStaticLiftM} />
        </Field>
        <Field label="Straight-pipe friction (m)">
          <NumberInput value={frictionM} onChange={setFrictionM} min={0} />
        </Field>
        <Field label="Fittings allowance (%)">
          <NumberInput value={fittingsPercent} onChange={setFittingsPercent} min={0} />
        </Field>
        <Field label="Residual pressure (kPa)">
          <NumberInput value={residualKpa} onChange={setResidualKpa} min={0} />
        </Field>
        <Field label="Flow (L/s)">
          <NumberInput value={flowLps} onChange={setFlowLps} min={0} />
        </Field>
        <Field label="Pump efficiency">
          <NumberInput value={efficiency} onChange={setEfficiency} min={0.1} />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Residual head", value: `${formatNumber(result.residualM)} m` },
            { label: "Fittings head", value: `${formatNumber(result.fittingsM)} m` },
            { label: "Total head", value: `${formatNumber(result.totalHead)} m` },
            { label: "Hydraulic power", value: `${formatNumber(result.hydraulicKw)} kW` },
            { label: "Shaft power", value: `${formatNumber(result.shaftKw)} kW` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function CoolingLoadWidget() {
  const [areaM2, setAreaM2] = useState(200);
  const [occupancy, setOccupancy] = useState("office");
  const [people, setPeople] = useState(20);
  const [lightingWm2, setLightingWm2] = useState(10);
  const [equipmentKw, setEquipmentKw] = useState(3);

  const result = useMemo(
    () => calculateCoolingLoad({ areaM2, occupancy, people, lightingWm2, equipmentKw }),
    [areaM2, occupancy, people, lightingWm2, equipmentKw],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Floor area (m²)">
          <NumberInput value={areaM2} onChange={setAreaM2} min={0} />
        </Field>
        <Field label="Occupancy">
          <SelectInput
            value={occupancy}
            onChange={setOccupancy}
            options={Object.keys(occupancyLoads).map((key) => ({
              value: key,
              label: `${key} (${occupancyLoads[key]} W/m²)`,
            }))}
          />
        </Field>
        <Field label="People">
          <NumberInput value={people} onChange={setPeople} min={0} step="1" />
        </Field>
        <Field label="Lighting (W/m²)">
          <NumberInput value={lightingWm2} onChange={setLightingWm2} min={0} />
        </Field>
        <Field label="Equipment (kW)">
          <NumberInput value={equipmentKw} onChange={setEquipmentKw} min={0} />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Fabric / occupancy", value: `${formatNumber(result.fabricKw)} kW` },
            { label: "People", value: `${formatNumber(result.peopleKw)} kW` },
            { label: "Lighting", value: `${formatNumber(result.lightingKw)} kW` },
            { label: "Total load", value: `${formatNumber(result.totalKw)} kW` },
            { label: "Cooling", value: `${formatNumber(result.tons)} TR` },
            { label: "Approx. airflow", value: `${formatNumber(result.airflowLs, 0)} L/s` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function DuctSizeWidget() {
  const [airflowLs, setAirflowLs] = useState(800);
  const [velocityMs, setVelocityMs] = useState(5);
  const [aspectRatio, setAspectRatio] = useState(2);

  const result = useMemo(
    () => calculateDuctSize({ airflowLs, velocityMs, aspectRatio }),
    [airflowLs, velocityMs, aspectRatio],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Airflow (L/s)">
          <NumberInput value={airflowLs} onChange={setAirflowLs} min={0} />
        </Field>
        <Field label="Target velocity (m/s)">
          <NumberInput value={velocityMs} onChange={setVelocityMs} min={0.1} />
        </Field>
        <Field label="Aspect ratio (W/H)">
          <NumberInput value={aspectRatio} onChange={setAspectRatio} min={1} />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Duct area", value: `${formatNumber(result.area, 3)} m²` },
            { label: "Round diameter", value: `${formatNumber(result.roundDiameterMm, 0)} mm` },
            { label: "Rectangular width", value: `${formatNumber(result.widthMm, 0)} mm` },
            { label: "Rectangular height", value: `${formatNumber(result.heightMm, 0)} mm` },
            { label: "Equivalent diameter", value: `${formatNumber(result.equivalentDiameterMm, 0)} mm` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function ConcreteWidget() {
  const [lengthM, setLengthM] = useState(5);
  const [widthM, setWidthM] = useState(4);
  const [depthM, setDepthM] = useState(0.15);
  const [wastePercent, setWastePercent] = useState(5);
  const [mix, setMix] = useState("M20");

  const result = useMemo(
    () => calculateConcrete({ lengthM, widthM, depthM, wastePercent, mix }),
    [lengthM, widthM, depthM, wastePercent, mix],
  );

  return (
    <Panel>
      <FormCard>
        <Field label="Length (m)">
          <NumberInput value={lengthM} onChange={setLengthM} min={0} />
        </Field>
        <Field label="Width (m)">
          <NumberInput value={widthM} onChange={setWidthM} min={0} />
        </Field>
        <Field label="Depth (m)">
          <NumberInput value={depthM} onChange={setDepthM} min={0} />
        </Field>
        <Field label="Waste (%)">
          <NumberInput value={wastePercent} onChange={setWastePercent} min={0} />
        </Field>
        <Field label="Mix">
          <SelectInput
            value={mix}
            onChange={setMix}
            options={["M10", "M15", "M20", "M25"].map((value) => ({ value, label: value }))}
          />
        </Field>
      </FormCard>
      <ResultCard>
        <ResultGrid
          items={[
            { label: "Wet volume", value: `${formatNumber(result.wetVolume, 3)} m³` },
            { label: "With waste", value: `${formatNumber(result.wetWithWaste, 3)} m³` },
            { label: "Cement", value: `${formatNumber(result.bags, 1)} bags` },
            { label: "Cement mass", value: `${formatNumber(result.cementKg, 0)} kg` },
            { label: "Sand", value: `${formatNumber(result.sandM3, 3)} m³` },
            { label: "Aggregate", value: `${formatNumber(result.aggregateM3, 3)} m³` },
          ]}
        />
      </ResultCard>
    </Panel>
  );
}

export function CalculatorWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "cable-size":
      return <CableSizeWidget />;
    case "voltage-drop":
      return <VoltageDropWidget />;
    case "motor-current":
      return <MotorCurrentWidget />;
    case "pipe-size":
      return <PipeSizeWidget />;
    case "pump-head":
      return <PumpHeadWidget />;
    case "cooling-load":
      return <CoolingLoadWidget />;
    case "duct-size":
      return <DuctSizeWidget />;
    case "concrete-volume":
      return <ConcreteWidget />;
    default:
      return null;
  }
}
