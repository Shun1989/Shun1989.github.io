export type Stage = { z1: number; z2: number; m: number };

export const ACTUATOR = {
  motorRpm: 9000,
  motorTorque: 0.008,
  stallTorque: 0.032,
  hallPerRev: 2,
  stageEfficiency: 0.92,
  speedRange: [24, 32] as const,
  minTorque: 1.5,
  released: [
    { z1: 10, z2: 42, m: 0.3 },
    { z1: 10, z2: 38, m: 0.4 },
    { z1: 11, z2: 35, m: 0.5 },
    { z1: 12, z2: 33, m: 0.6 },
    { z1: 13, z2: 30, m: 0.8 },
  ] as Stage[],
};

export function evaluateTrain(stages: Stage[]) {
  const ratios = stages.map(stage => stage.z2 / stage.z1);
  const ratio = ratios.reduce((product, value) => product * value, 1);
  const efficiency = ACTUATOR.stageEfficiency ** stages.length;
  let shaftHz = ACTUATOR.motorRpm / 60;
  const mesh = stages.map((stage, index) => {
    const frequency = shaftHz * stage.z1;
    shaftHz /= ratios[index];
    return frequency;
  });
  return {
    ratios,
    ratio,
    outputRpm: ACTUATOR.motorRpm / ratio,
    torque: ACTUATOR.motorTorque * ratio * efficiency,
    stall: ACTUATOR.stallTorque * ratio * efficiency,
    counts: ACTUATOR.hallPerRev * ratio,
    centers: stages.map(stage => stage.m * (stage.z1 + stage.z2) / 2),
    mesh,
    shift: stages.map(stage => Math.max(0, (17 - stage.z1) / 17)),
  };
}

export const STRUT = {
  motorRpm: 7800,
  slowRpm: 6500,
  slots: 12,
  lead: 6,
  stroke: 180,
  resonance: 820,
  stages: [
    { sun: 10, ring: 38, planets: 3 },
    { sun: 12, ring: 42, planets: 3 },
  ],
};

const planetaryRatios = STRUT.stages.map(stage => 1 + stage.ring / stage.sun);
export const strutRatio = planetaryRatios.reduce((product, value) => product * value, 1);

export function strutMetrics(rpm = STRUT.motorRpm) {
  const spindleRpm = rpm / strutRatio;
  const speed = spindleRpm / 60 * STRUT.lead;
  return { spindleRpm, speed, time: STRUT.stroke / speed, ripple: rpm / 60 * STRUT.slots };
}

export const ORDERS = [
  { id: 'rotation', order: 1, level: 46, width: 8 },
  { id: 'mesh2', order: STRUT.stages[1].ring / strutRatio, level: 51, width: 9 },
  { id: 'mesh1', order: STRUT.stages[0].ring / planetaryRatios[0], level: 56, width: 10 },
  { id: 'commutation', order: STRUT.slots, level: 49, width: 12 },
];

export const crossingRpm = STRUT.resonance / ORDERS[2].order * 60;

export function nvhPeaks(rpm: number) {
  const shaftHz = rpm / 60;
  const coupling = Math.exp(-(((shaftHz * ORDERS[2].order - STRUT.resonance) / 45) ** 2));
  const peaks = ORDERS.map(item => ({
    ...item,
    frequency: shaftHz * item.order,
    level: item.level + (item.id === 'mesh1' ? 13 * coupling : 0),
  }));
  return [...peaks, { id: 'resonance', order: 0, frequency: STRUT.resonance, level: 58 + 5 * coupling, width: 26 }];
}

export function spectrum(rpm: number, maxFrequency = 2000, steps = 400) {
  const peaks = nvhPeaks(rpm);
  return Array.from({ length: steps + 1 }, (_, index) => {
    const frequency = index / steps * maxFrequency;
    return [frequency, levelAt(peaks, frequency)] as const;
  });
}

export function levelAt(peaks: ReturnType<typeof nvhPeaks>, frequency: number) {
  const floor = 28 + 2.6 * Math.sin(frequency / 53) + 1.8 * Math.sin(frequency / 17.3) - frequency / 400;
  const power = peaks.reduce((sum, peak) => sum + 10 ** (peak.level / 10) * Math.exp(-(((frequency - peak.frequency) / peak.width) ** 2)), 10 ** (floor / 10));
  return 10 * Math.log10(power);
}

export const COVER_MODE = 1480;

export const SPECTRUM_BOX = { left: 56, right: 704, top: 86, bottom: 300, maxFrequency: 2000, minDb: 20, maxDb: 75 };
export const spectrumX = (frequency: number) => SPECTRUM_BOX.left + frequency / SPECTRUM_BOX.maxFrequency * (SPECTRUM_BOX.right - SPECTRUM_BOX.left);
export const spectrumY = (db: number) => SPECTRUM_BOX.bottom - (db - SPECTRUM_BOX.minDb) / (SPECTRUM_BOX.maxDb - SPECTRUM_BOX.minDb) * (SPECTRUM_BOX.bottom - SPECTRUM_BOX.top);
export const spectrumPath = (rpm: number) => 'M' + spectrum(rpm).map(([frequency, db]) => `${spectrumX(frequency).toFixed(1)} ${spectrumY(db).toFixed(1)}`).join('L');

export const CAMPBELL_BOX = { left: 56, right: 440, top: 20, bottom: 270, minRpm: 5600, maxRpm: 9000, maxFrequency: 2000 };
export const campbellX = (rpm: number) => CAMPBELL_BOX.left + (rpm - CAMPBELL_BOX.minRpm) / (CAMPBELL_BOX.maxRpm - CAMPBELL_BOX.minRpm) * (CAMPBELL_BOX.right - CAMPBELL_BOX.left);
export const campbellY = (frequency: number) => CAMPBELL_BOX.bottom - frequency / CAMPBELL_BOX.maxFrequency * (CAMPBELL_BOX.bottom - CAMPBELL_BOX.top);

export function placePeaks(rpm: number) {
  const all = nvhPeaks(rpm);
  const peaks = [...all].sort((a, b) => a.frequency - b.frequency);
  const rows = [24, 48, 72];
  const half = 54;
  return peaks.map((peak, index) => {
    const x = spectrumX(peak.frequency);
    const y = spectrumY(levelAt(all, peak.frequency));
    const labelX = Math.min(SPECTRUM_BOX.right - half, Math.max(SPECTRUM_BOX.left + half, x));
    return { ...peak, x, y, labelX, labelY: rows[index % rows.length] + 6 };
  });
}

export function gearOutline(teeth: number, module: number, scale: number, rotation = 0) {
  const pitch = module * teeth / 2 * scale;
  const tip = pitch + module * scale;
  const root = pitch - 1.25 * module * scale;
  const step = 2 * Math.PI / teeth;
  const profile = [[-0.5, root], [-0.27, root], [-0.17, pitch], [-0.1, tip], [0.1, tip], [0.17, pitch], [0.27, root]] as const;
  const points: string[] = [];
  for (let tooth = 0; tooth < teeth; tooth++) {
    for (const [offset, radius] of profile) {
      const angle = rotation + (tooth + offset) * step;
      points.push(`${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`);
    }
  }
  return 'M' + points.join('L') + 'Z';
}

export const fixed = (value: number, digits = 1) => value.toFixed(digits);
