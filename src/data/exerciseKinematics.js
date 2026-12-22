// Biomechanical 3D kinematic timelines for all 25 exercises.
// Coordinate convention (Three.js right-hand rule):
// +Y = Up, +Z = Forward (facing viewer), +X = Character's Left, -X = Character's Right.
// Limbs hang along -Y in rest pose:
//   -X rotation brings -Y forward (+Z); +X rotation brings -Y backward (-Z).
//   For Torso (+Y up): +X rotation leans forward (+Z); -X leans backward (-Z).
//   Knee flexion (+X), Elbow flexion (-X).

const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

const ZERO = [0, 0, 0];

function blendPoses(start, peak, t) {
  const keys = [
    'pelvisPos',
    'pelvisRot',
    'spineRot',
    'chestRot',
    'neckRot',
    'shoulderL',
    'shoulderR',
    'elbowL',
    'elbowR',
    'wristL',
    'wristR',
    'hipL',
    'hipR',
    'kneeL',
    'kneeR',
    'ankleL',
    'ankleR',
  ];
  const out = {};
  for (const k of keys) {
    const a = start[k] || (k === 'pelvisPos' ? [0, 0.9, 0] : ZERO);
    const b = peak[k] || a;
    out[k] = lerp3(a, b, t);
  }
  return out;
}

// Smooth cycle helper: cycle goes 0 -> 1 repeatedly.
// Returns { p: 0..1 (progress toward peak), isConcentric: boolean, breath: 'INHALE'|'EXHALE'|'BRACE', effort: 0..1 }
export function evaluateCycle(cycle, concentricFirst = true, isIsometric = false) {
  if (isIsometric) {
    const wave = 0.5 + 0.5 * Math.sin(cycle * Math.PI * 2);
    return {
      p: wave,
      effort: 0.72 + 0.28 * wave,
      breath: wave > 0.5 ? 'EXHALE' : 'INHALE',
      phaseLabel: 'ISOMETRIC CORE BRACE',
    };
  }

  // Asymmetric realistic rep tempo: 0..0.45 transition A, 0.45..0.55 brief pause, 0.55..0.95 return, 0.95..1 pause
  let rawP = 0;
  let goingToPeak = true;

  if (cycle < 0.45) {
    rawP = easeInOutSine(cycle / 0.45);
    goingToPeak = true;
  } else if (cycle < 0.55) {
    rawP = 1;
    goingToPeak = true;
  } else if (cycle < 0.95) {
    rawP = 1 - easeInOutSine((cycle - 0.55) / 0.4);
    goingToPeak = false;
  } else {
    rawP = 0;
    goingToPeak = false;
  }

  const isConcentric = concentricFirst ? goingToPeak : !goingToPeak;
  const effort = concentricFirst ? rawP : 1 - rawP;
  const breath = isConcentric ? 'EXHALE' : 'INHALE';
  const phaseLabel = isConcentric ? 'CONCENTRIC DRIVE' : 'ECCENTRIC CONTROL';

  return { p: rawP, effort, breath, phaseLabel };
}

export const EXERCISE_KINEMATICS = {
  'bench-press': {
    equipment: 'flat-bench-barbell',
    handProp: 'barbell',
    camera: [2.05, 1.35, 1.85],
    target: [0, 0.62, 0],
    concentricFirst: false, // starts top lockout -> lowers to chest -> presses up
    arrow: { pos: [0, 1.05, -0.15], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.5, 0.14],
          pelvisRot: [-Math.PI / 2, 0, 0],
          hipL: [-1.18, 0, 0.14],
          hipR: [-1.18, 0, -0.14],
          kneeL: [1.28, 0, 0],
          kneeR: [1.28, 0, 0],
          shoulderL: [-1.52, 0, 0.12],
          shoulderR: [-1.52, 0, -0.12],
          elbowL: [-0.08, 0, 0],
          elbowR: [-0.08, 0, 0],
        },
        {
          pelvisPos: [0, 0.5, 0.14],
          pelvisRot: [-Math.PI / 2, 0, 0],
          hipL: [-1.18, 0, 0.14],
          hipR: [-1.18, 0, -0.14],
          kneeL: [1.28, 0, 0],
          kneeR: [1.28, 0, 0],
          shoulderL: [-0.42, 0, 0.78],
          shoulderR: [-0.42, 0, -0.78],
          elbowL: [-1.72, 0, 0],
          elbowR: [-1.72, 0, 0],
        },
        p
      ),
  },

  'incline-dumbbell-press': {
    equipment: 'incline-bench',
    handProp: 'dumbbell',
    camera: [1.95, 1.45, 1.95],
    target: [0, 0.78, 0.05],
    concentricFirst: false,
    arrow: { pos: [0, 1.25, 0.05], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.48, 0.18],
          pelvisRot: [-0.82, 0, 0],
          hipL: [-0.75, 0, 0.16],
          hipR: [-0.75, 0, -0.16],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-2.28, 0, 0.1],
          shoulderR: [-2.28, 0, -0.1],
          elbowL: [-0.1, 0, 0],
          elbowR: [-0.1, 0, 0],
        },
        {
          pelvisPos: [0, 0.48, 0.18],
          pelvisRot: [-0.82, 0, 0],
          hipL: [-0.75, 0, 0.16],
          hipR: [-0.75, 0, -0.16],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-1.05, 0, 0.78],
          shoulderR: [-1.05, 0, -0.78],
          elbowL: [-1.68, 0, 0],
          elbowR: [-1.68, 0, 0],
        },
        p
      ),
  },

  'push-ups': {
    equipment: 'floor-mat',
    handProp: 'none',
    camera: [2.0, 1.05, 1.75],
    target: [0, 0.35, 0],
    concentricFirst: false,
    arrow: { pos: [0, 0.65, 0.2], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.42, -0.14],
          pelvisRot: [1.3, 0, 0],
          shoulderL: [-1.3, 0, 0.18],
          shoulderR: [-1.3, 0, -0.18],
          elbowL: [-0.06, 0, 0],
          elbowR: [-0.06, 0, 0],
          ankleL: [-1.25, 0, 0],
          ankleR: [-1.25, 0, 0],
        },
        {
          pelvisPos: [0, 0.22, -0.14],
          pelvisRot: [1.5, 0, 0],
          shoulderL: [-0.42, 0, 0.64],
          shoulderR: [-0.42, 0, -0.64],
          elbowL: [-1.78, 0, 0],
          elbowR: [-1.78, 0, 0],
          ankleL: [-1.35, 0, 0],
          ankleR: [-1.35, 0, 0],
        },
        p
      ),
  },

  'cable-fly': {
    equipment: 'dual-cable-tower',
    handProp: 'cable-handle',
    camera: [1.5, 1.45, 2.35],
    target: [0, 1.05, 0],
    concentricFirst: true,
    arrow: { pos: [0, 1.15, 0.48], dir: [1, 0, 0], type: 'converge' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.88, 0],
          spineRot: [0.18, 0, 0],
          hipL: [-0.28, 0, 0.06],
          kneeL: [0.28, 0, 0],
          hipR: [0.22, 0, -0.06],
          kneeR: [0.12, 0, 0],
          shoulderL: [-0.2, 0, 1.35],
          shoulderR: [-0.2, 0, -1.35],
          elbowL: [-0.36, 0, 0],
          elbowR: [-0.36, 0, 0],
        },
        {
          pelvisPos: [0, 0.88, 0],
          spineRot: [0.2, 0, 0],
          hipL: [-0.28, 0, 0.06],
          kneeL: [0.28, 0, 0],
          hipR: [0.22, 0, -0.06],
          kneeR: [0.12, 0, 0],
          shoulderL: [-1.42, 0, 0.18],
          shoulderR: [-1.42, 0, -0.18],
          elbowL: [-0.42, 0, 0],
          elbowR: [-0.42, 0, 0],
        },
        p
      ),
  },

  'pull-ups': {
    equipment: 'pullup-rig',
    handProp: 'none',
    camera: [1.7, 1.55, 2.35],
    target: [0, 1.35, 0],
    concentricFirst: true,
    arrow: { pos: [0.65, 1.45, 0], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.96, 0],
          spineRot: [-0.04, 0, 0],
          shoulderL: [-2.96, 0, 0.34],
          shoulderR: [-2.96, 0, -0.34],
          elbowL: [-0.08, 0, 0],
          elbowR: [-0.08, 0, 0],
          kneeL: [0.35, 0, 0],
          kneeR: [0.35, 0, 0],
        },
        {
          pelvisPos: [0, 1.38, 0.04],
          spineRot: [-0.15, 0, 0],
          shoulderL: [-1.45, 0, 0.92],
          shoulderR: [-1.45, 0, -0.92],
          elbowL: [-2.05, 0, 0],
          elbowR: [-2.05, 0, 0],
          kneeL: [0.65, 0, 0],
          kneeR: [0.65, 0, 0],
        },
        p
      ),
  },

  'lat-pulldown': {
    equipment: 'lat-pulldown-machine',
    handProp: 'lat-bar',
    camera: [1.85, 1.45, 2.15],
    target: [0, 1.05, 0],
    concentricFirst: true,
    arrow: { pos: [0.62, 1.35, 0.1], dir: [0, -1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.52, 0.08],
          spineRot: [-0.08, 0, 0],
          hipL: [-1.45, 0, 0.14],
          hipR: [-1.45, 0, -0.14],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-2.85, 0, 0.36],
          shoulderR: [-2.85, 0, -0.36],
          elbowL: [-0.18, 0, 0],
          elbowR: [-0.18, 0, 0],
        },
        {
          pelvisPos: [0, 0.52, 0.08],
          spineRot: [-0.24, 0, 0],
          hipL: [-1.45, 0, 0.14],
          hipR: [-1.45, 0, -0.14],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-0.72, 0, 0.85],
          shoulderR: [-0.72, 0, -0.85],
          elbowL: [-2.05, 0, 0],
          elbowR: [-2.05, 0, 0],
        },
        p
      ),
  },

  'seated-cable-row': {
    equipment: 'seated-row-machine',
    handProp: 'v-grip',
    camera: [2.15, 1.15, 1.75],
    target: [0, 0.72, 0.1],
    concentricFirst: true,
    arrow: { pos: [0, 1.18, 0.15], dir: [0, 0, -1], type: 'horizontal' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.44, -0.25],
          spineRot: [0.16, 0, 0],
          hipL: [-1.45, 0, 0.1],
          hipR: [-1.45, 0, -0.1],
          kneeL: [0.24, 0, 0],
          kneeR: [0.24, 0, 0],
          shoulderL: [-1.45, 0, 0.05],
          shoulderR: [-1.45, 0, -0.05],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
        },
        {
          pelvisPos: [0, 0.44, -0.25],
          spineRot: [-0.08, 0, 0],
          hipL: [-1.45, 0, 0.1],
          hipR: [-1.45, 0, -0.1],
          kneeL: [0.24, 0, 0],
          kneeR: [0.24, 0, 0],
          shoulderL: [0.46, 0, 0.16],
          shoulderR: [0.46, 0, -0.16],
          elbowL: [-1.92, 0, 0],
          elbowR: [-1.92, 0, 0],
        },
        p
      ),
  },

  deadlift: {
    equipment: 'deadlift-platform',
    handProp: 'barbell',
    camera: [2.1, 1.15, 1.9],
    target: [0, 0.78, 0],
    concentricFirst: true,
    arrow: { pos: [0.75, 0.85, 0.15], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.64, -0.22],
          spineRot: [0.88, 0, 0],
          chestRot: [0.12, 0, 0],
          neckRot: [-0.45, 0, 0],
          hipL: [-1.36, 0, 0.1],
          hipR: [-1.36, 0, -0.1],
          kneeL: [0.76, 0, 0],
          kneeR: [0.76, 0, 0],
          ankleL: [-0.26, 0, 0],
          ankleR: [-0.26, 0, 0],
          shoulderL: [-0.95, 0, 0.08],
          shoulderR: [-0.95, 0, -0.08],
          elbowL: [-0.04, 0, 0],
          elbowR: [-0.04, 0, 0],
        },
        {
          pelvisPos: [0, 0.9, 0],
          spineRot: [0.02, 0, 0],
          chestRot: [0, 0, 0],
          neckRot: [0, 0, 0],
          hipL: [0, 0, 0.08],
          hipR: [0, 0, -0.08],
          kneeL: [0, 0, 0],
          kneeR: [0, 0, 0],
          ankleL: [0, 0, 0],
          ankleR: [0, 0, 0],
          shoulderL: [-0.08, 0, 0.08],
          shoulderR: [-0.08, 0, -0.08],
          elbowL: [-0.04, 0, 0],
          elbowR: [-0.04, 0, 0],
        },
        p
      ),
  },

  'shoulder-press': {
    equipment: 'upright-bench',
    handProp: 'dumbbell',
    camera: [1.65, 1.45, 2.05],
    target: [0, 1.05, 0],
    concentricFirst: true,
    arrow: { pos: [0.65, 1.45, 0], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.52, 0],
          hipL: [-1.45, 0, 0.16],
          hipR: [-1.45, 0, -0.16],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-0.82, 0, 1.05],
          shoulderR: [-0.82, 0, -1.05],
          elbowL: [-1.95, 0, 0],
          elbowR: [-1.95, 0, 0],
        },
        {
          pelvisPos: [0, 0.52, 0],
          hipL: [-1.45, 0, 0.16],
          hipR: [-1.45, 0, -0.16],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-2.95, 0, 0.22],
          shoulderR: [-2.95, 0, -0.22],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
        },
        p
      ),
  },

  'lateral-raises': {
    equipment: 'floor-mat',
    handProp: 'dumbbell',
    camera: [1.35, 1.45, 2.25],
    target: [0, 1.08, 0],
    concentricFirst: true,
    arrow: { pos: [0.75, 1.28, 0], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          spineRot: [0.08, 0, 0],
          shoulderL: [-0.12, 0, 0.12],
          shoulderR: [-0.12, 0, -0.12],
          elbowL: [-0.22, 0, 0],
          elbowR: [-0.22, 0, 0],
        },
        {
          pelvisPos: [0, 0.9, 0],
          spineRot: [0.08, 0, 0],
          shoulderL: [-0.24, 0, 1.42],
          shoulderR: [-0.24, 0, -1.42],
          elbowL: [-0.28, 0, 0],
          elbowR: [-0.28, 0, 0],
        },
        p
      ),
  },

  'front-raises': {
    equipment: 'floor-mat',
    handProp: 'dumbbell',
    camera: [2.0, 1.35, 1.75],
    target: [0, 1.12, 0.15],
    concentricFirst: true,
    arrow: { pos: [0.45, 1.35, 0.45], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.16, 0, 0.06],
          shoulderR: [-0.16, 0, -0.06],
          elbowL: [-0.14, 0, 0],
          elbowR: [-0.14, 0, 0],
        },
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-1.52, 0, 0.06],
          shoulderR: [-1.52, 0, -0.06],
          elbowL: [-0.16, 0, 0],
          elbowR: [-0.16, 0, 0],
        },
        p
      ),
  },

  'face-pulls': {
    equipment: 'high-cable-pulley',
    handProp: 'rope',
    camera: [1.95, 1.45, 1.95],
    target: [0, 1.25, 0],
    concentricFirst: true,
    arrow: { pos: [0, 1.62, 0.15], dir: [0, 0, -1], type: 'horizontal' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.88, 0],
          hipL: [-0.22, 0, 0.06],
          kneeL: [0.22, 0, 0],
          hipR: [0.18, 0, -0.06],
          kneeR: [0.1, 0, 0],
          shoulderL: [-1.52, 0, 0.08],
          shoulderR: [-1.52, 0, -0.08],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
        },
        {
          pelvisPos: [0, 0.88, 0],
          hipL: [-0.22, 0, 0.06],
          kneeL: [0.22, 0, 0],
          hipR: [0.18, 0, -0.06],
          kneeR: [0.1, 0, 0],
          shoulderL: [-1.4, 0, 1.15],
          shoulderR: [-1.4, 0, -1.15],
          elbowL: [-1.75, 0, 0],
          elbowR: [-1.75, 0, 0],
        },
        p
      ),
  },

  'dumbbell-bicep-curl': {
    equipment: 'floor-mat',
    handProp: 'dumbbell',
    camera: [1.75, 1.35, 1.85],
    target: [0, 1.08, 0],
    concentricFirst: true,
    arrow: { pos: [0.46, 1.15, 0.28], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.08, 0, 0.1],
          shoulderR: [-0.08, 0, -0.1],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
        },
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.2, 0, 0.1],
          shoulderR: [-0.2, 0, -0.1],
          elbowL: [-2.18, 0, 0],
          elbowR: [-2.18, 0, 0],
          wristL: [0, 0.65, 0],
          wristR: [0, -0.65, 0],
        },
        p
      ),
  },

  'hammer-curl': {
    equipment: 'floor-mat',
    handProp: 'dumbbell-hammer',
    camera: [1.75, 1.35, 1.85],
    target: [0, 1.08, 0],
    concentricFirst: true,
    arrow: { pos: [0.46, 1.15, 0.28], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.08, 0, 0.12],
          shoulderR: [-0.08, 0, -0.12],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
        },
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.18, 0, 0.12],
          shoulderR: [-0.18, 0, -0.12],
          elbowL: [-2.12, 0, 0],
          elbowR: [-2.12, 0, 0],
        },
        p
      ),
  },

  'barbell-curl': {
    equipment: 'floor-mat',
    handProp: 'barbell',
    camera: [1.75, 1.35, 1.95],
    target: [0, 1.08, 0],
    concentricFirst: true,
    arrow: { pos: [0.55, 1.15, 0.28], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.1, 0, 0.05],
          shoulderR: [-0.1, 0, -0.05],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
        },
        {
          pelvisPos: [0, 0.9, 0],
          shoulderL: [-0.24, 0, 0.05],
          shoulderR: [-0.24, 0, -0.05],
          elbowL: [-2.12, 0, 0],
          elbowR: [-2.12, 0, 0],
        },
        p
      ),
  },

  'tricep-pushdown': {
    equipment: 'high-cable-pulley',
    handProp: 'pushdown-bar',
    camera: [1.85, 1.35, 1.9],
    target: [0, 1.12, 0],
    concentricFirst: true,
    arrow: { pos: [0.46, 1.02, 0.25], dir: [0, -1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.89, 0],
          spineRot: [0.1, 0, 0],
          shoulderL: [0.05, 0, 0.05],
          shoulderR: [0.05, 0, -0.05],
          elbowL: [-2.05, 0, 0],
          elbowR: [-2.05, 0, 0],
        },
        {
          pelvisPos: [0, 0.89, 0],
          spineRot: [0.1, 0, 0],
          shoulderL: [-0.12, 0, 0.05],
          shoulderR: [-0.12, 0, -0.05],
          elbowL: [-0.06, 0, 0],
          elbowR: [-0.06, 0, 0],
        },
        p
      ),
  },

  'overhead-tricep-extension': {
    equipment: 'upright-bench',
    handProp: 'overhead-dumbbell',
    camera: [1.85, 1.55, 1.75],
    target: [0, 1.25, 0],
    concentricFirst: true,
    arrow: { pos: [0.45, 1.65, -0.1], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.52, 0],
          hipL: [-1.45, 0, 0.16],
          hipR: [-1.45, 0, -0.16],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-2.95, 0, 0.14],
          shoulderR: [-2.95, 0, -0.14],
          elbowL: [-2.18, 0, 0],
          elbowR: [-2.18, 0, 0],
        },
        {
          pelvisPos: [0, 0.52, 0],
          hipL: [-1.45, 0, 0.16],
          hipR: [-1.45, 0, -0.16],
          kneeL: [1.45, 0, 0],
          kneeR: [1.45, 0, 0],
          shoulderL: [-2.98, 0, 0.08],
          shoulderR: [-2.98, 0, -0.08],
          elbowL: [-0.08, 0, 0],
          elbowR: [-0.08, 0, 0],
        },
        p
      ),
  },

  'bench-dips': {
    equipment: 'bench-dips-station',
    handProp: 'none',
    camera: [2.05, 1.05, 1.85],
    target: [0, 0.45, 0.3],
    concentricFirst: false,
    arrow: { pos: [0.45, 0.65, 0.3], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.44, 0.34],
          spineRot: [0.05, 0, 0],
          shoulderL: [0.45, 0, 0.12],
          shoulderR: [0.45, 0, -0.12],
          elbowL: [-0.12, 0, 0],
          elbowR: [-0.12, 0, 0],
          hipL: [-1.05, 0, 0.08],
          hipR: [-1.05, 0, -0.08],
          kneeL: [0.1, 0, 0],
          kneeR: [0.1, 0, 0],
        },
        {
          pelvisPos: [0, 0.22, 0.36],
          spineRot: [0.08, 0, 0],
          shoulderL: [1.05, 0, 0.16],
          shoulderR: [1.05, 0, -0.16],
          elbowL: [-1.62, 0, 0],
          elbowR: [-1.62, 0, 0],
          hipL: [-1.32, 0, 0.08],
          hipR: [-1.32, 0, -0.08],
          kneeL: [0.15, 0, 0],
          kneeR: [0.15, 0, 0],
        },
        p
      ),
  },

  squats: {
    equipment: 'squat-rack-barbell',
    handProp: 'squat-barbell',
    camera: [2.05, 1.25, 1.95],
    target: [0, 0.85, 0],
    concentricFirst: false,
    arrow: { pos: [0.75, 1.05, 0], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          spineRot: [0.06, 0, 0],
          hipL: [0, 0, 0.1],
          hipR: [0, 0, -0.1],
          kneeL: [0, 0, 0],
          kneeR: [0, 0, 0],
          shoulderL: [-0.55, 0, 0.92],
          shoulderR: [-0.55, 0, -0.92],
          elbowL: [-2.15, 0, 0],
          elbowR: [-2.15, 0, 0],
        },
        {
          pelvisPos: [0, 0.48, -0.14],
          spineRot: [0.48, 0, 0],
          hipL: [-1.72, 0, 0.18],
          hipR: [-1.72, 0, -0.18],
          kneeL: [1.92, 0, 0],
          kneeR: [1.92, 0, 0],
          ankleL: [-0.32, 0, 0],
          ankleR: [-0.32, 0, 0],
          shoulderL: [-0.65, 0, 0.92],
          shoulderR: [-0.65, 0, -0.92],
          elbowL: [-2.15, 0, 0],
          elbowR: [-2.15, 0, 0],
        },
        p
      ),
  },

  'leg-press': {
    equipment: 'leg-press-machine',
    handProp: 'none',
    camera: [2.25, 1.2, 1.65],
    target: [0, 0.65, 0.15],
    concentricFirst: false,
    arrow: { pos: [0, 1.25, 0.5], dir: [0, 0.7, 0.7], type: 'angled-press' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.4, -0.35],
          pelvisRot: [-0.85, 0, 0],
          hipL: [-0.82, 0, 0.12],
          hipR: [-0.82, 0, -0.12],
          kneeL: [0.16, 0, 0],
          kneeR: [0.16, 0, 0],
          shoulderL: [0.25, 0, 0.16],
          shoulderR: [0.25, 0, -0.16],
          elbowL: [-0.4, 0, 0],
          elbowR: [-0.4, 0, 0],
        },
        {
          pelvisPos: [0, 0.4, -0.35],
          pelvisRot: [-0.85, 0, 0],
          hipL: [-1.52, 0, 0.16],
          hipR: [-1.52, 0, -0.16],
          kneeL: [1.75, 0, 0],
          kneeR: [1.75, 0, 0],
          shoulderL: [0.25, 0, 0.16],
          shoulderR: [0.25, 0, -0.16],
          elbowL: [-0.4, 0, 0],
          elbowR: [-0.4, 0, 0],
        },
        p
      ),
  },

  lunges: {
    equipment: 'floor-mat',
    handProp: 'dumbbell',
    camera: [2.15, 1.2, 1.65],
    target: [0, 0.75, 0.05],
    concentricFirst: false,
    arrow: { pos: [0.55, 0.85, 0.1], dir: [0, 1, 0], type: 'vertical' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.9, 0],
          hipL: [-0.28, 0, 0.08],
          kneeL: [0.18, 0, 0],
          hipR: [0.22, 0, -0.08],
          kneeR: [0.1, 0, 0],
          shoulderL: [-0.08, 0, 0.14],
          shoulderR: [-0.08, 0, -0.14],
        },
        {
          pelvisPos: [0, 0.56, 0.12],
          spineRot: [0.1, 0, 0],
          hipL: [-1.45, 0, 0.08],
          kneeL: [1.48, 0, 0],
          ankleL: [-0.15, 0, 0],
          hipR: [0.38, 0, -0.08],
          kneeR: [1.42, 0, 0],
          shoulderL: [-0.14, 0, 0.14],
          shoulderR: [-0.14, 0, -0.14],
        },
        p
      ),
  },

  'leg-extension': {
    equipment: 'leg-extension-machine',
    handProp: 'none',
    camera: [2.05, 1.1, 1.65],
    target: [0, 0.65, 0.15],
    concentricFirst: true,
    arrow: { pos: [0.45, 0.65, 0.65], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.54, 0],
          spineRot: [-0.12, 0, 0],
          hipL: [-1.45, 0, 0.12],
          hipR: [-1.45, 0, -0.12],
          kneeL: [1.58, 0, 0],
          kneeR: [1.58, 0, 0],
          shoulderL: [0.1, 0, 0.18],
          shoulderR: [0.1, 0, -0.18],
          elbowL: [-0.55, 0, 0],
          elbowR: [-0.55, 0, 0],
        },
        {
          pelvisPos: [0, 0.54, 0],
          spineRot: [-0.12, 0, 0],
          hipL: [-1.45, 0, 0.12],
          hipR: [-1.45, 0, -0.12],
          kneeL: [0.06, 0, 0],
          kneeR: [0.06, 0, 0],
          shoulderL: [0.1, 0, 0.18],
          shoulderR: [0.1, 0, -0.18],
          elbowL: [-0.55, 0, 0],
          elbowR: [-0.55, 0, 0],
        },
        p
      ),
  },

  'leg-curl': {
    equipment: 'leg-curl-machine',
    handProp: 'none',
    camera: [2.05, 1.05, 1.65],
    target: [0, 0.62, 0],
    concentricFirst: true,
    arrow: { pos: [0.45, 0.72, -0.65], dir: [0, 1, 0], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.56, 0.12],
          pelvisRot: [1.5, 0, 0],
          hipL: [0.05, 0, 0.08],
          hipR: [0.05, 0, -0.08],
          kneeL: [0.15, 0, 0],
          kneeR: [0.15, 0, 0],
          shoulderL: [-1.45, 0, 0.16],
          shoulderR: [-1.45, 0, -0.16],
          elbowL: [-0.65, 0, 0],
          elbowR: [-0.65, 0, 0],
        },
        {
          pelvisPos: [0, 0.56, 0.12],
          pelvisRot: [1.5, 0, 0],
          hipL: [0.05, 0, 0.08],
          hipR: [0.05, 0, -0.08],
          kneeL: [2.05, 0, 0],
          kneeR: [2.05, 0, 0],
          shoulderL: [-1.45, 0, 0.16],
          shoulderR: [-1.45, 0, -0.16],
          elbowL: [-0.65, 0, 0],
          elbowR: [-0.65, 0, 0],
        },
        p
      ),
  },

  plank: {
    equipment: 'floor-mat',
    handProp: 'none',
    camera: [2.0, 0.95, 1.75],
    target: [0, 0.28, 0],
    isIsometric: true,
    concentricFirst: true,
    arrow: { pos: [0, 0.56, 0.05], dir: [0, 1, 0], type: 'brace' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.3, -0.1],
          pelvisRot: [1.48, 0, 0],
          shoulderL: [-1.45, 0, 0.06],
          shoulderR: [-1.45, 0, -0.06],
          elbowL: [-1.52, 0, 0],
          elbowR: [-1.52, 0, 0],
          ankleL: [-1.35, 0, 0],
          ankleR: [-1.35, 0, 0],
        },
        {
          pelvisPos: [0, 0.315, -0.1],
          pelvisRot: [1.46, 0, 0],
          shoulderL: [-1.45, 0, 0.06],
          shoulderR: [-1.45, 0, -0.06],
          elbowL: [-1.52, 0, 0],
          elbowR: [-1.52, 0, 0],
          ankleL: [-1.35, 0, 0],
          ankleR: [-1.35, 0, 0],
        },
        p
      ),
  },

  crunches: {
    equipment: 'floor-mat',
    handProp: 'none',
    camera: [1.95, 1.05, 1.65],
    target: [0, 0.3, 0],
    concentricFirst: true,
    arrow: { pos: [0, 0.55, -0.15], dir: [0, 1, 0.5], type: 'arc' },
    poseAt: (p) =>
      blendPoses(
        {
          pelvisPos: [0, 0.1, -0.05],
          pelvisRot: [-Math.PI / 2, 0, 0],
          spineRot: [0, 0, 0],
          chestRot: [0, 0, 0],
          neckRot: [0.08, 0, 0],
          hipL: [-1.95, 0, 0.14],
          hipR: [-1.95, 0, -0.14],
          kneeL: [1.75, 0, 0],
          kneeR: [1.75, 0, 0],
          shoulderL: [-1.75, 0, 0.85],
          shoulderR: [-1.75, 0, -0.85],
          elbowL: [-2.15, 0, 0],
          elbowR: [-2.15, 0, 0],
        },
        {
          pelvisPos: [0, 0.1, -0.05],
          pelvisRot: [-Math.PI / 2, 0, 0],
          spineRot: [0.42, 0, 0],
          chestRot: [0.38, 0, 0],
          neckRot: [0.24, 0, 0],
          hipL: [-1.95, 0, 0.14],
          hipR: [-1.95, 0, -0.14],
          kneeL: [1.75, 0, 0],
          kneeR: [1.75, 0, 0],
          shoulderL: [-1.75, 0, 0.85],
          shoulderR: [-1.75, 0, -0.85],
          elbowL: [-2.15, 0, 0],
          elbowR: [-2.15, 0, 0],
        },
        p
      ),
  },
};
