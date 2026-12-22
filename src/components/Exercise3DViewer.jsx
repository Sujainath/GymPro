import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Grid, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  Activity,
  Eye,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Wind,
} from 'lucide-react';
import { EXERCISE_KINEMATICS, evaluateCycle } from '../data/exerciseKinematics';

const LIME = '#CCFF00';
const ORANGE = '#FF5500';

// Helper component for sculpted muscle mesh with concentric activation glow & flex swell
function MuscleMesh({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  geometry = 'sphere',
  args = [0.06, 16, 16],
  active = false,
  effortRef,
  showHighlight = true,
  accentColor = LIME,
}) {
  const meshRef = useRef();
  const matRef = useRef();

  useFrame(() => {
    const effort = effortRef?.current ?? 0.5;
    if (meshRef.current && active && showHighlight) {
      const swell = 1 + effort * 0.1;
      meshRef.current.scale.set(scale[0] * swell, scale[1] * (1 + effort * 0.04), scale[2] * swell);
    } else if (meshRef.current) {
      meshRef.current.scale.set(scale[0], scale[1], scale[2]);
    }
    if (matRef.current) {
      if (active && showHighlight) {
        matRef.current.emissiveIntensity = 0.55 + effort * 1.45;
        matRef.current.opacity = 1;
      } else {
        matRef.current.emissiveIntensity = 0;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} castShadow>
      {geometry === 'capsule' && <capsuleGeometry args={args} />}
      {geometry === 'box' && <boxGeometry args={args} />}
      {geometry === 'sphere' && <sphereGeometry args={args} />}
      <meshStandardMaterial
        ref={matRef}
        color={active && showHighlight ? accentColor : '#242936'}
        emissive={active && showHighlight ? accentColor : '#000000'}
        emissiveIntensity={active && showHighlight ? 0.9 : 0}
        roughness={active && showHighlight ? 0.25 : 0.45}
        metalness={0.35}
      />
    </mesh>
  );
}

// Dumbbell mesh attached to hand
function DumbbellProp({ hammer = false, accentColor = LIME }) {
  return (
    <group rotation={hammer ? [Math.PI / 2, 0, 0] : [0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.015, 0.015, 0.22, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.085, 0]} castShadow>
        <cylinderGeometry args={[0.062, 0.062, 0.042, 16]} />
        <meshStandardMaterial color="#181b22" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.085, 0]} castShadow>
        <cylinderGeometry args={[0.062, 0.062, 0.042, 16]} />
        <meshStandardMaterial color="#181b22" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.008, 16]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, -0.11, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.008, 16]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

// Camera controller that smoothly adapts when exercise changes
function CameraRig({ cameraPos, target }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    camera.position.set(cameraPos[0], cameraPos[1], cameraPos[2]);
    if (controlsRef.current) {
      controlsRef.current.target.set(target[0], target[1], target[2]);
      controlsRef.current.update();
    }
  }, [camera, cameraPos, target]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={1.4}
      maxDistance={4.2}
      maxPolarAngle={Math.PI * 0.49}
    />
  );
}

// Animated 3D arrow showing movement vector
function MotionVectorArrow({ arrow, phaseRef, accentColor }) {
  const groupRef = useRef();
  const dir = useMemo(() => new THREE.Vector3(...arrow.dir).normalize(), [arrow.dir]);
  const quat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return q;
  }, [dir]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const pulse = Math.sin(clock.getElapsedTime() * 4) * 0.04;
    const p = phaseRef.current || 0;
    const offset = (p - 0.5) * 0.12 + pulse;
    groupRef.current.position.set(
      arrow.pos[0] + dir.x * offset,
      arrow.pos[1] + dir.y * offset,
      arrow.pos[2] + dir.z * offset
    );
  });

  return (
    <group ref={groupRef} position={arrow.pos} quaternion={quat}>
      <mesh position={[0, 0.08, 0]}>
        <coneGeometry args={[0.042, 0.11, 14]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.15, 10]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
      </mesh>
    </group>
  );
}

// Static gym equipment meshes tailored per exercise
function GymEquipment({ type, accentColor }) {
  const steelMat = <meshStandardMaterial color="#1f2430" metalness={0.75} roughness={0.3} />;
  const padMat = <meshStandardMaterial color="#0f1116" metalness={0.1} roughness={0.85} />;

  switch (type) {
    case 'flat-bench-barbell':
      return (
        <group>
          {/* Bench Pad */}
          <mesh position={[0, 0.44, -0.15]} castShadow receiveShadow>
            <boxGeometry args={[0.34, 0.08, 1.18]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.22, -0.52]}>
            <boxGeometry args={[0.08, 0.42, 0.08]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 0.22, 0.24]}>
            <boxGeometry args={[0.08, 0.42, 0.08]} />
            {steelMat}
          </mesh>
          {/* Rack uprights */}
          <mesh position={[-0.55, 0.65, -0.52]}>
            <boxGeometry args={[0.06, 1.3, 0.06]} />
            {steelMat}
          </mesh>
          <mesh position={[0.55, 0.65, -0.52]}>
            <boxGeometry args={[0.06, 1.3, 0.06]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'incline-bench':
      return (
        <group>
          {/* Seat */}
          <mesh position={[0, 0.42, 0.22]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[0.34, 0.07, 0.36]} />
            {padMat}
          </mesh>
          {/* Incline Backrest */}
          <mesh position={[0, 0.72, -0.16]} rotation={[-0.78, 0, 0]}>
            <boxGeometry args={[0.34, 0.07, 0.82]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.21, 0.22]}>
            <boxGeometry args={[0.07, 0.42, 0.07]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 0.26, -0.22]}>
            <boxGeometry args={[0.07, 0.52, 0.07]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'upright-bench':
      return (
        <group>
          <mesh position={[0, 0.45, 0.08]}>
            <boxGeometry args={[0.36, 0.07, 0.42]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.82, -0.14]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[0.32, 0.75, 0.07]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.08, 0.44, 0.08]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'dual-cable-tower':
      return (
        <group>
          <mesh position={[-1.05, 1.15, -0.15]}>
            <boxGeometry args={[0.12, 2.3, 0.16]} />
            {steelMat}
          </mesh>
          <mesh position={[1.05, 1.15, -0.15]}>
            <boxGeometry args={[0.12, 2.3, 0.16]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 2.28, -0.15]}>
            <boxGeometry args={[2.22, 0.08, 0.12]} />
            {steelMat}
          </mesh>
          <mesh position={[-0.98, 1.38, -0.15]}>
            <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0.98, 1.38, -0.15]}>
            <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.6} />
          </mesh>
        </group>
      );

    case 'pullup-rig':
      return (
        <group>
          <mesh position={[-0.68, 1.18, 0]}>
            <boxGeometry args={[0.08, 2.36, 0.08]} />
            {steelMat}
          </mesh>
          <mesh position={[0.68, 1.18, 0]}>
            <boxGeometry args={[0.08, 2.36, 0.08]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 2.22, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.025, 0.025, 1.38, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      );

    case 'lat-pulldown-machine':
      return (
        <group>
          <mesh position={[0, 0.46, 0.06]}>
            <boxGeometry args={[0.36, 0.08, 0.45]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.23, 0.06]}>
            <boxGeometry args={[0.08, 0.46, 0.08]} />
            {steelMat}
          </mesh>
          {/* Thigh pad */}
          <mesh position={[0, 0.72, 0.34]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.065, 0.065, 0.46, 16]} />
            {padMat}
          </mesh>
          {/* Tower */}
          <mesh position={[0, 1.15, 0.72]}>
            <boxGeometry args={[0.14, 2.3, 0.14]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 2.24, 0.42]}>
            <boxGeometry args={[0.1, 0.1, 0.72]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'seated-row-machine':
      return (
        <group>
          <mesh position={[0, 0.38, -0.12]}>
            <boxGeometry args={[0.36, 0.08, 0.85]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.19, -0.25]}>
            <boxGeometry args={[0.08, 0.38, 0.08]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 0.75, 0.85]}>
            <boxGeometry args={[0.26, 1.5, 0.16]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 0.38, 0.56]} rotation={[-0.4, 0, 0]}>
            <boxGeometry args={[0.42, 0.28, 0.05]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'deadlift-platform':
    case 'squat-rack-barbell':
      return (
        <group>
          <mesh position={[0, 0.015, 0]} receiveShadow>
            <boxGeometry args={[1.9, 0.03, 1.3]} />
            <meshStandardMaterial color="#111319" roughness={0.75} />
          </mesh>
          {type === 'squat-rack-barbell' && (
            <>
              <mesh position={[-0.64, 1.05, -0.35]}>
                <boxGeometry args={[0.07, 2.1, 0.07]} />
                {steelMat}
              </mesh>
              <mesh position={[0.64, 1.05, -0.35]}>
                <boxGeometry args={[0.07, 2.1, 0.07]} />
                {steelMat}
              </mesh>
            </>
          )}
        </group>
      );

    case 'high-cable-pulley':
      return (
        <group>
          <mesh position={[0, 1.12, 0.75]}>
            <boxGeometry args={[0.16, 2.24, 0.16]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 2.18, 0.52]}>
            <boxGeometry args={[0.1, 0.08, 0.55]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'bench-dips-station':
      return (
        <group>
          <mesh position={[0, 0.42, -0.05]}>
            <boxGeometry args={[0.72, 0.08, 0.42]} />
            {padMat}
          </mesh>
          <mesh position={[-0.28, 0.21, -0.05]}>
            <boxGeometry args={[0.07, 0.42, 0.07]} />
            {steelMat}
          </mesh>
          <mesh position={[0.28, 0.21, -0.05]}>
            <boxGeometry args={[0.07, 0.42, 0.07]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'leg-press-machine':
      return (
        <group>
          <mesh position={[0, 0.36, -0.38]} rotation={[-0.85, 0, 0]}>
            <boxGeometry args={[0.42, 0.08, 0.78]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.72, 0.15]} rotation={[0.78, 0, 0]}>
            <boxGeometry args={[0.12, 0.08, 1.7]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'leg-extension-machine':
      return (
        <group>
          <mesh position={[0, 0.48, 0.05]}>
            <boxGeometry args={[0.42, 0.08, 0.46]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.82, -0.18]}>
            <boxGeometry args={[0.38, 0.65, 0.08]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <boxGeometry args={[0.1, 0.48, 0.1]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'leg-curl-machine':
      return (
        <group>
          <mesh position={[0, 0.48, 0.08]} rotation={[0.08, 0, 0]}>
            <boxGeometry args={[0.44, 0.08, 1.15]} />
            {padMat}
          </mesh>
          <mesh position={[0, 0.24, -0.3]}>
            <boxGeometry args={[0.1, 0.48, 0.1]} />
            {steelMat}
          </mesh>
          <mesh position={[0, 0.24, 0.42]}>
            <boxGeometry args={[0.1, 0.48, 0.1]} />
            {steelMat}
          </mesh>
        </group>
      );

    case 'floor-mat':
    default:
      return (
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <boxGeometry args={[1.2, 0.02, 1.9]} />
          <meshStandardMaterial color="#12141c" roughness={0.85} />
        </mesh>
      );
  }
}

// Main Articulated 3D Anatomical Humanoid + World-Locked Props
function ArticulatedAthlete({
  exercise,
  kinematic,
  isPlaying,
  speed,
  manualPhase,
  isScrubbing,
  showHighlight,
  onTelemetry,
}) {
  const muscleKeys = useMemo(() => new Set(exercise.muscleKeys || []), [exercise.muscleKeys]);
  const accentColor = exercise.category === 'Legs' || exercise.category === 'Abs' ? ORANGE : LIME;

  const cycleRef = useRef(0);
  const effortRef = useRef(0.5);
  const phaseRef = useRef(0);
  const repCountRef = useRef(0);
  const lastTelemetryRef = useRef(0);

  // Skeleton joint refs
  const pelvisRef = useRef();
  const spineRef = useRef();
  const chestRef = useRef();
  const neckRef = useRef();
  const shoulderLRef = useRef();
  const shoulderRRef = useRef();
  const elbowLRef = useRef();
  const elbowRRef = useRef();
  const wristLRef = useRef();
  const wristRRef = useRef();
  const handLAnchor = useRef();
  const handRAnchor = useRef();
  const hipLRef = useRef();
  const hipRRef = useRef();
  const kneeLRef = useRef();
  const kneeRRef = useRef();
  const ankleLRef = useRef();
  const ankleRRef = useRef();
  const footLAnchor = useRef();
  const footRAnchor = useRef();

  // Dynamic equipment refs
  const barbellRef = useRef();
  const legPressSledRef = useRef();
  const rollerPadRef = useRef();
  const cableLineLRef = useRef();
  const cableLineRRef = useRef();
  const [cablePts, setCablePts] = useState({
    l: [
      [0, 1, 0],
      [0, 1, 0],
    ],
    r: [
      [0, 1, 0],
      [0, 1, 0],
    ],
  });

  const tmpL = useMemo(() => new THREE.Vector3(), []);
  const tmpR = useMemo(() => new THREE.Vector3(), []);
  const tmpMid = useMemo(() => new THREE.Vector3(), []);
  const tmpDir = useMemo(() => new THREE.Vector3(), []);
  const tmpQuat = useMemo(() => new THREE.Quaternion(), []);
  const tmpFootL = useMemo(() => new THREE.Vector3(), []);
  const tmpFootR = useMemo(() => new THREE.Vector3(), []);
  const upVec = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  useEffect(() => {
    cycleRef.current = 0;
    repCountRef.current = 0;
  }, [exercise.id]);

  useFrame((_, delta) => {
    if (isScrubbing) {
      cycleRef.current = manualPhase;
    } else if (isPlaying) {
      const prev = cycleRef.current;
      const next = (prev + delta * 0.34 * speed) % 1;
      if (next < prev) {
        repCountRef.current += 1;
      }
      cycleRef.current = next;
    }

    const { p, effort, breath, phaseLabel } = evaluateCycle(
      cycleRef.current,
      kinematic.concentricFirst,
      kinematic.isIsometric
    );
    effortRef.current = effort;
    phaseRef.current = p;

    const pose = kinematic.poseAt(p);

    if (pelvisRef.current) {
      pelvisRef.current.position.set(...pose.pelvisPos);
      pelvisRef.current.rotation.set(...pose.pelvisRot);
    }
    if (spineRef.current) spineRef.current.rotation.set(...pose.spineRot);
    if (chestRef.current) chestRef.current.rotation.set(...pose.chestRot);
    if (neckRef.current) neckRef.current.rotation.set(...pose.neckRot);
    if (shoulderLRef.current) shoulderLRef.current.rotation.set(...pose.shoulderL);
    if (shoulderRRef.current) shoulderRRef.current.rotation.set(...pose.shoulderR);
    if (elbowLRef.current) elbowLRef.current.rotation.set(...pose.elbowL);
    if (elbowRRef.current) elbowRRef.current.rotation.set(...pose.elbowR);
    if (wristLRef.current) wristLRef.current.rotation.set(...pose.wristL);
    if (wristRRef.current) wristRRef.current.rotation.set(...pose.wristR);
    if (hipLRef.current) hipLRef.current.rotation.set(...pose.hipL);
    if (hipRRef.current) hipRRef.current.rotation.set(...pose.hipR);
    if (kneeLRef.current) kneeLRef.current.rotation.set(...pose.kneeL);
    if (kneeRRef.current) kneeRRef.current.rotation.set(...pose.kneeR);
    if (ankleLRef.current) ankleLRef.current.rotation.set(...pose.ankleL);
    if (ankleRRef.current) ankleRRef.current.rotation.set(...pose.ankleR);

    // Update world matrices before reading hand/foot world positions
    if (pelvisRef.current) pelvisRef.current.updateMatrixWorld(true);

    if (handLAnchor.current && handRAnchor.current) {
      handLAnchor.current.getWorldPosition(tmpL);
      handRAnchor.current.getWorldPosition(tmpR);

      if (barbellRef.current) {
        if (kinematic.handProp === 'squat-barbell') {
          // Rest barbell across upper traps behind neck
          tmpMid.addVectors(tmpL, tmpR).multiplyScalar(0.5);
          barbellRef.current.position.set(0, tmpMid.y + 0.06, tmpMid.z - 0.08);
          barbellRef.current.rotation.set(0, 0, Math.PI / 2);
        } else {
          tmpMid.addVectors(tmpL, tmpR).multiplyScalar(0.5);
          barbellRef.current.position.copy(tmpMid);
          tmpDir.subVectors(tmpL, tmpR).normalize();
          if (tmpDir.lengthSq() > 0.001) {
            tmpQuat.setFromUnitVectors(upVec, tmpDir);
            barbellRef.current.quaternion.copy(tmpQuat);
          }
        }
      }

      // Live cable lines
      if (
        kinematic.equipment === 'dual-cable-tower' ||
        kinematic.equipment === 'lat-pulldown-machine' ||
        kinematic.equipment === 'seated-row-machine' ||
        kinematic.equipment === 'high-cable-pulley'
      ) {
        const now = performance.now();
        if (now - lastTelemetryRef.current > 32) {
          if (kinematic.equipment === 'dual-cable-tower') {
            setCablePts({
              l: [
                [0.98, 1.38, -0.15],
                [tmpL.x, tmpL.y, tmpL.z],
              ],
              r: [
                [-0.98, 1.38, -0.15],
                [tmpR.x, tmpR.y, tmpR.z],
              ],
            });
          } else if (kinematic.equipment === 'lat-pulldown-machine') {
            setCablePts({
              l: [
                [0, 2.2, 0.14],
                [(tmpL.x + tmpR.x) / 2, (tmpL.y + tmpR.y) / 2, (tmpL.z + tmpR.z) / 2],
              ],
              r: [
                [0, 2.2, 0.14],
                [(tmpL.x + tmpR.x) / 2, (tmpL.y + tmpR.y) / 2, (tmpL.z + tmpR.z) / 2],
              ],
            });
          } else if (kinematic.equipment === 'seated-row-machine') {
            setCablePts({
              l: [
                [0, 0.56, 0.78],
                [(tmpL.x + tmpR.x) / 2, (tmpL.y + tmpR.y) / 2, (tmpL.z + tmpR.z) / 2],
              ],
              r: [
                [0, 0.56, 0.78],
                [(tmpL.x + tmpR.x) / 2, (tmpL.y + tmpR.y) / 2, (tmpL.z + tmpR.z) / 2],
              ],
            });
          } else if (kinematic.equipment === 'high-cable-pulley') {
            setCablePts({
              l: [
                [0, 2.14, 0.35],
                [tmpL.x, tmpL.y, tmpL.z],
              ],
              r: [
                [0, 2.14, 0.35],
                [tmpR.x, tmpR.y, tmpR.z],
              ],
            });
          }
        }
      }
    }

    // Dynamic leg press sled / roller pads synced to feet
    if (footLAnchor.current && footRAnchor.current) {
      footLAnchor.current.getWorldPosition(tmpFootL);
      footRAnchor.current.getWorldPosition(tmpFootR);
      tmpMid.addVectors(tmpFootL, tmpFootR).multiplyScalar(0.5);

      if (legPressSledRef.current) {
        legPressSledRef.current.position.set(0, tmpMid.y + 0.04, tmpMid.z + 0.08);
      }
      if (rollerPadRef.current) {
        rollerPadRef.current.position.set(0, tmpMid.y + 0.06, tmpMid.z + (exercise.id === 'leg-curl' ? -0.04 : 0.06));
      }
    }

    // Throttle React UI telemetry callbacks (~15fps)
    const now = performance.now();
    if (now - lastTelemetryRef.current > 65) {
      lastTelemetryRef.current = now;
      onTelemetry?.({
        cycle: cycleRef.current,
        effort: Math.round(effort * 100),
        breath,
        phaseLabel,
        reps: repCountRef.current,
      });
    }
  });

  const isDB = kinematic.handProp === 'dumbbell' || kinematic.handProp === 'dumbbell-hammer' || kinematic.handProp === 'overhead-dumbbell';
  const isBarbell =
    kinematic.handProp === 'barbell' ||
    kinematic.handProp === 'squat-barbell' ||
    kinematic.handProp === 'lat-bar' ||
    kinematic.handProp === 'pushdown-bar' ||
    kinematic.handProp === 'v-grip' ||
    kinematic.handProp === 'rope';

  const hasCable =
    kinematic.equipment === 'dual-cable-tower' ||
    kinematic.equipment === 'lat-pulldown-machine' ||
    kinematic.equipment === 'seated-row-machine' ||
    kinematic.equipment === 'high-cable-pulley';

  return (
    <group>
      <GymEquipment type={kinematic.equipment} accentColor={accentColor} />

      {/* Live Dynamic Cables */}
      {hasCable && (
        <>
          <Line ref={cableLineLRef} points={cablePts.l} color={accentColor} lineWidth={2} />
          {kinematic.equipment === 'dual-cable-tower' && (
            <Line ref={cableLineRRef} points={cablePts.r} color={accentColor} lineWidth={2} />
          )}
        </>
      )}

      {/* World-locked Barbell / Lat-Bar / Attachment */}
      {isBarbell && (
        <group ref={barbellRef}>
          <mesh castShadow>
            <cylinderGeometry
              args={[
                0.016,
                0.016,
                kinematic.handProp === 'v-grip'
                  ? 0.22
                  : kinematic.handProp === 'pushdown-bar' || kinematic.handProp === 'rope'
                  ? 0.38
                  : kinematic.handProp === 'lat-bar'
                  ? 1.08
                  : 1.38,
                16,
              ]}
            />
            <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
          </mesh>
          {(kinematic.handProp === 'barbell' || kinematic.handProp === 'squat-barbell') && (
            <>
              <mesh position={[0, 0.52, 0]} castShadow>
                <cylinderGeometry args={[0.17, 0.17, 0.06, 24]} />
                <meshStandardMaterial color="#161922" metalness={0.5} roughness={0.35} />
              </mesh>
              <mesh position={[0, -0.52, 0]} castShadow>
                <cylinderGeometry args={[0.17, 0.17, 0.06, 24]} />
                <meshStandardMaterial color="#161922" metalness={0.5} roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.56, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.012, 24]} />
                <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
              </mesh>
              <mesh position={[0, -0.56, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.012, 24]} />
                <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
              </mesh>
            </>
          )}
        </group>
      )}

      {/* Dynamic Leg Press Sled */}
      {kinematic.equipment === 'leg-press-machine' && (
        <group ref={legPressSledRef} rotation={[-0.78, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.58, 0.42, 0.06]} />
            <meshStandardMaterial color="#1f2430" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.035]}>
            <boxGeometry args={[0.52, 0.04, 0.02]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.7} />
          </mesh>
        </group>
      )}

      {/* Dynamic Ankle Roller Pad (Leg Extension / Curl) */}
      {(kinematic.equipment === 'leg-extension-machine' || kinematic.equipment === 'leg-curl-machine') && (
        <mesh ref={rollerPadRef} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.46, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.35} roughness={0.6} />
        </mesh>
      )}

      {/* 3D Motion Vector Arrow */}
      {kinematic.arrow && (
        <MotionVectorArrow arrow={kinematic.arrow} phaseRef={phaseRef} accentColor={accentColor} />
      )}

      {/* ==================== ARTICULATED 3D HUMAN CHARACTER ==================== */}
      <group ref={pelvisRef} position={[0, 0.9, 0]}>
        {/* Pelvis Core */}
        <mesh castShadow>
          <boxGeometry args={[0.26, 0.13, 0.16]} />
          <meshStandardMaterial color="#1a1e28" roughness={0.45} metalness={0.3} />
        </mesh>

        {/* Glutes (Back of Pelvis) */}
        <MuscleMesh
          position={[0.068, -0.02, -0.075]}
          args={[0.075, 16, 16]}
          scale={[1, 1.05, 0.85]}
          active={muscleKeys.has('glutes')}
          effortRef={effortRef}
          showHighlight={showHighlight}
          accentColor={accentColor}
        />
        <MuscleMesh
          position={[-0.068, -0.02, -0.075]}
          args={[0.075, 16, 16]}
          scale={[1, 1.05, 0.85]}
          active={muscleKeys.has('glutes')}
          effortRef={effortRef}
          showHighlight={showHighlight}
          accentColor={accentColor}
        />

        {/* SPINE / ABDOMEN */}
        <group ref={spineRef} position={[0, 0.08, 0]}>
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.115, 0.125, 0.24, 16]} />
            <meshStandardMaterial color="#1c202a" roughness={0.45} metalness={0.3} />
          </mesh>

          {/* 6-Pack Abs */}
          {[0.05, 0.12, 0.19].map((y, idx) => (
            <React.Fragment key={idx}>
              <MuscleMesh
                position={[0.042, y, 0.11]}
                geometry="box"
                args={[0.062, 0.048, 0.03]}
                active={muscleKeys.has('abs')}
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />
              <MuscleMesh
                position={[-0.042, y, 0.11]}
                geometry="box"
                args={[0.062, 0.048, 0.03]}
                active={muscleKeys.has('abs')}
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />
            </React.Fragment>
          ))}

          {/* Lower Back Erectors */}
          <MuscleMesh
            position={[0.045, 0.11, -0.105]}
            geometry="capsule"
            args={[0.036, 0.14, 8, 12]}
            active={muscleKeys.has('lowerBack')}
            effortRef={effortRef}
            showHighlight={showHighlight}
            accentColor={accentColor}
          />
          <MuscleMesh
            position={[-0.045, 0.11, -0.105]}
            geometry="capsule"
            args={[0.036, 0.14, 8, 12]}
            active={muscleKeys.has('lowerBack')}
            effortRef={effortRef}
            showHighlight={showHighlight}
            accentColor={accentColor}
          />

          {/* CHEST / UPPER TORSO */}
          <group ref={chestRef} position={[0, 0.24, 0]}>
            <mesh position={[0, 0.12, 0]} castShadow>
              <cylinderGeometry args={[0.165, 0.12, 0.26, 16]} />
              <meshStandardMaterial color="#1d222d" roughness={0.42} metalness={0.32} />
            </mesh>

            {/* Pectorals (Left & Right) */}
            <MuscleMesh
              position={[0.075, 0.14, 0.125]}
              geometry="box"
              args={[0.125, 0.095, 0.055]}
              active={muscleKeys.has('pectorals') || muscleKeys.has('upperPecs')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />
            <MuscleMesh
              position={[-0.075, 0.14, 0.125]}
              geometry="box"
              args={[0.125, 0.095, 0.055]}
              active={muscleKeys.has('pectorals') || muscleKeys.has('upperPecs')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />

            {/* Lats (Left & Right V-Taper) */}
            <MuscleMesh
              position={[0.12, 0.07, -0.07]}
              rotation={[0, 0, -0.25]}
              geometry="capsule"
              args={[0.045, 0.16, 8, 12]}
              active={muscleKeys.has('lats')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />
            <MuscleMesh
              position={[-0.12, 0.07, -0.07]}
              rotation={[0, 0, 0.25]}
              geometry="capsule"
              args={[0.045, 0.16, 8, 12]}
              active={muscleKeys.has('lats')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />

            {/* Upper Back / Rhomboids / Traps */}
            <MuscleMesh
              position={[0, 0.17, -0.115]}
              geometry="box"
              args={[0.19, 0.14, 0.05]}
              active={muscleKeys.has('upperBack')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />

            {/* NECK & SCULPTED HEAD */}
            <group ref={neckRef} position={[0, 0.27, 0]}>
              <mesh position={[0, 0.05, 0]} castShadow>
                <cylinderGeometry args={[0.052, 0.062, 0.1, 14]} />
                <meshStandardMaterial color="#212633" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.16, 0.015]} castShadow>
                <capsuleGeometry args={[0.088, 0.08, 12, 16]} />
                <meshStandardMaterial color="#272c3a" roughness={0.38} metalness={0.35} />
              </mesh>
              {/* Visor / Eyeline orientation marker so front face is unmistakable */}
              <mesh position={[0, 0.17, 0.092]}>
                <boxGeometry args={[0.11, 0.025, 0.02]} />
                <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.85} />
              </mesh>
            </group>

            {/* LEFT ARM */}
            <group ref={shoulderLRef} position={[0.215, 0.2, 0]}>
              {/* Deltoid */}
              <MuscleMesh
                position={[0, 0, 0]}
                args={[0.068, 16, 16]}
                active={
                  muscleKeys.has('anteriorDelts') ||
                  muscleKeys.has('lateralDelts') ||
                  muscleKeys.has('rearDelts')
                }
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />
              {/* Upper Arm */}
              <mesh position={[0, -0.14, 0]} castShadow>
                <capsuleGeometry args={[0.048, 0.2, 10, 14]} />
                <meshStandardMaterial color="#1f2430" roughness={0.42} metalness={0.3} />
              </mesh>
              {/* Bicep */}
              <MuscleMesh
                position={[0, -0.14, 0.036]}
                geometry="capsule"
                args={[0.036, 0.14, 8, 12]}
                active={muscleKeys.has('biceps')}
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />
              {/* Tricep */}
              <MuscleMesh
                position={[0, -0.14, -0.036]}
                geometry="capsule"
                args={[0.036, 0.14, 8, 12]}
                active={muscleKeys.has('triceps')}
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />

              {/* Elbow L */}
              <group ref={elbowLRef} position={[0, -0.28, 0]}>
                <mesh>
                  <sphereGeometry args={[0.042, 14, 14]} />
                  <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.25} />
                </mesh>
                {/* Forearm */}
                <MuscleMesh
                  position={[0, -0.125, 0]}
                  geometry="capsule"
                  args={[0.036, 0.18, 10, 14]}
                  active={muscleKeys.has('forearms')}
                  effortRef={effortRef}
                  showHighlight={showHighlight}
                  accentColor={accentColor}
                />
                <group ref={wristLRef} position={[0, -0.25, 0]}>
                  <group ref={handLAnchor}>
                    <mesh castShadow>
                      <sphereGeometry args={[0.036, 12, 12]} />
                      <meshStandardMaterial color="#334155" metalness={0.5} />
                    </mesh>
                    {isDB && (
                      <DumbbellProp
                        hammer={kinematic.handProp === 'dumbbell-hammer'}
                        accentColor={accentColor}
                      />
                    )}
                  </group>
                </group>
              </group>
            </group>

            {/* RIGHT ARM */}
            <group ref={shoulderRRef} position={[-0.215, 0.2, 0]}>
              <MuscleMesh
                position={[0, 0, 0]}
                args={[0.068, 16, 16]}
                active={
                  muscleKeys.has('anteriorDelts') ||
                  muscleKeys.has('lateralDelts') ||
                  muscleKeys.has('rearDelts')
                }
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />
              <mesh position={[0, -0.14, 0]} castShadow>
                <capsuleGeometry args={[0.048, 0.2, 10, 14]} />
                <meshStandardMaterial color="#1f2430" roughness={0.42} metalness={0.3} />
              </mesh>
              <MuscleMesh
                position={[0, -0.14, 0.036]}
                geometry="capsule"
                args={[0.036, 0.14, 8, 12]}
                active={muscleKeys.has('biceps')}
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />
              <MuscleMesh
                position={[0, -0.14, -0.036]}
                geometry="capsule"
                args={[0.036, 0.14, 8, 12]}
                active={muscleKeys.has('triceps')}
                effortRef={effortRef}
                showHighlight={showHighlight}
                accentColor={accentColor}
              />

              <group ref={elbowRRef} position={[0, -0.28, 0]}>
                <mesh>
                  <sphereGeometry args={[0.042, 14, 14]} />
                  <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.25} />
                </mesh>
                <MuscleMesh
                  position={[0, -0.125, 0]}
                  geometry="capsule"
                  args={[0.036, 0.18, 10, 14]}
                  active={muscleKeys.has('forearms')}
                  effortRef={effortRef}
                  showHighlight={showHighlight}
                  accentColor={accentColor}
                />
                <group ref={wristRRef} position={[0, -0.25, 0]}>
                  <group ref={handRAnchor}>
                    <mesh castShadow>
                      <sphereGeometry args={[0.036, 12, 12]} />
                      <meshStandardMaterial color="#334155" metalness={0.5} />
                    </mesh>
                    {isDB && kinematic.handProp !== 'overhead-dumbbell' && (
                      <DumbbellProp
                        hammer={kinematic.handProp === 'dumbbell-hammer'}
                        accentColor={accentColor}
                      />
                    )}
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>

        {/* LEFT LEG */}
        <group ref={hipLRef} position={[0.105, -0.04, 0]}>
          <mesh position={[0, -0.21, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.3, 12, 16]} />
            <meshStandardMaterial color="#1f2430" roughness={0.42} metalness={0.3} />
          </mesh>
          {/* Quad */}
          <MuscleMesh
            position={[0, -0.2, 0.048]}
            geometry="capsule"
            args={[0.052, 0.24, 10, 14]}
            active={muscleKeys.has('quads')}
            effortRef={effortRef}
            showHighlight={showHighlight}
            accentColor={accentColor}
          />
          {/* Hamstring */}
          <MuscleMesh
            position={[0, -0.2, -0.048]}
            geometry="capsule"
            args={[0.048, 0.24, 10, 14]}
            active={muscleKeys.has('hamstrings')}
            effortRef={effortRef}
            showHighlight={showHighlight}
            accentColor={accentColor}
          />

          <group ref={kneeLRef} position={[0, -0.42, 0]}>
            <mesh>
              <sphereGeometry args={[0.055, 14, 14]} />
              <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.2, 0]} castShadow>
              <capsuleGeometry args={[0.048, 0.3, 12, 16]} />
              <meshStandardMaterial color="#1f2430" roughness={0.42} metalness={0.3} />
            </mesh>
            {/* Calf */}
            <MuscleMesh
              position={[0, -0.14, -0.036]}
              geometry="capsule"
              args={[0.04, 0.14, 8, 12]}
              active={muscleKeys.has('calves')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />
            <group ref={ankleLRef} position={[0, -0.4, 0]}>
              <group ref={footLAnchor}>
                <mesh position={[0, -0.03, 0.055]} castShadow>
                  <boxGeometry args={[0.088, 0.055, 0.2]} />
                  <meshStandardMaterial color="#0f1218" roughness={0.6} />
                </mesh>
              </group>
            </group>
          </group>
        </group>

        {/* RIGHT LEG */}
        <group ref={hipRRef} position={[-0.105, -0.04, 0]}>
          <mesh position={[0, -0.21, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.3, 12, 16]} />
            <meshStandardMaterial color="#1f2430" roughness={0.42} metalness={0.3} />
          </mesh>
          <MuscleMesh
            position={[0, -0.2, 0.048]}
            geometry="capsule"
            args={[0.052, 0.24, 10, 14]}
            active={muscleKeys.has('quads')}
            effortRef={effortRef}
            showHighlight={showHighlight}
            accentColor={accentColor}
          />
          <MuscleMesh
            position={[0, -0.2, -0.048]}
            geometry="capsule"
            args={[0.048, 0.24, 10, 14]}
            active={muscleKeys.has('hamstrings')}
            effortRef={effortRef}
            showHighlight={showHighlight}
            accentColor={accentColor}
          />

          <group ref={kneeRRef} position={[0, -0.42, 0]}>
            <mesh>
              <sphereGeometry args={[0.055, 14, 14]} />
              <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.2, 0]} castShadow>
              <capsuleGeometry args={[0.048, 0.3, 12, 16]} />
              <meshStandardMaterial color="#1f2430" roughness={0.42} metalness={0.3} />
            </mesh>
            <MuscleMesh
              position={[0, -0.14, -0.036]}
              geometry="capsule"
              args={[0.04, 0.14, 8, 12]}
              active={muscleKeys.has('calves')}
              effortRef={effortRef}
              showHighlight={showHighlight}
              accentColor={accentColor}
            />
            <group ref={ankleRRef} position={[0, -0.4, 0]}>
              <group ref={footRAnchor}>
                <mesh position={[0, -0.03, 0.055]} castShadow>
                  <boxGeometry args={[0.088, 0.055, 0.2]} />
                  <meshStandardMaterial color="#0f1218" roughness={0.6} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function Exercise3DViewer({ exercise }) {
  const kinematic = EXERCISE_KINEMATICS[exercise.id] || EXERCISE_KINEMATICS['bench-press'];
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [showHighlight, setShowHighlight] = useState(true);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [manualPhase, setManualPhase] = useState(0);
  const [cameraNonce, setCameraNonce] = useState(0);
  const [telemetry, setTelemetry] = useState({
    cycle: 0,
    effort: 50,
    breath: 'EXHALE',
    phaseLabel: 'CONCENTRIC DRIVE',
    reps: 0,
  });

  const accentColor = exercise.category === 'Legs' || exercise.category === 'Abs' ? ORANGE : LIME;

  return (
    <div className="relative flex flex-col rounded-2xl overflow-hidden bg-[#07080c] border border-white/10 shadow-2xl">
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#0b0d13]/90">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 12px ${accentColor}` }}
          />
          <span className="font-mono-tech text-xs uppercase tracking-widest text-white/80">
            3D BIOMECHANICS ENGINE // #{exercise.number}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono-tech">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
            <Wind className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span className="text-white/60">BREATH:</span>
            <span
              className={`font-bold ${
                telemetry.breath === 'EXHALE' ? 'text-[#CCFF00]' : 'text-sky-400'
              }`}
            >
              {telemetry.breath}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
            <Activity className="w-3.5 h-3.5 text-[#FF5500]" />
            <span className="text-white/60">REPS:</span>
            <span className="text-white font-bold">{telemetry.reps}</span>
          </div>
        </div>
      </div>

      {/* 3D Interactive Stage */}
      <div className="relative h-[270px] sm:h-[420px] w-full bg-gradient-to-b from-[#0b0d14] via-[#07080b] to-[#050507]">
        <Canvas shadows dpr={[1, 2]} camera={{ fov: 42, position: kinematic.camera }}>
          <color attach="background" args={['#07080c']} />
          <fog attach="fog" args={['#07080c', 4.5, 9.5]} />
          <ambientLight intensity={0.65} />
          <directionalLight position={[3, 5, 4]} intensity={1.8} castShadow color="#ffffff" />
          <directionalLight position={[-3, 3, -2]} intensity={0.9} color={accentColor} />
          <pointLight position={[0, 2.4, 2]} intensity={1.1} color="#e2e8f0" />

          <CameraRig
            key={`${exercise.id}-${cameraNonce}`}
            cameraPos={kinematic.camera}
            target={kinematic.target}
          />

          <ArticulatedAthlete
            exercise={exercise}
            kinematic={kinematic}
            isPlaying={isPlaying}
            speed={speed}
            manualPhase={manualPhase}
            isScrubbing={isScrubbing}
            showHighlight={showHighlight}
            onTelemetry={setTelemetry}
          />

          <Grid
            position={[0, 0.002, 0]}
            args={[10, 10]}
            cellSize={0.5}
            cellThickness={0.6}
            cellColor="#1e293b"
            sectionSize={2}
            sectionThickness={1}
            sectionColor="#334155"
            fadeDistance={7}
          />
          <ContactShadows position={[0, 0.001, 0]} opacity={0.55} scale={6} blur={2} />
        </Canvas>

        {/* Live Floating Muscle Activation & Phase Overlay */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10">
            <div className="text-[10px] font-mono-tech text-white/50 uppercase tracking-wider">
              {telemetry.phaseLabel}
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="w-24 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{ width: `${telemetry.effort}%`, backgroundColor: accentColor }}
                />
              </div>
              <span className="text-[11px] font-mono-tech font-bold" style={{ color: accentColor }}>
                {telemetry.effort}%
              </span>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur border border-white/10 text-[10px] font-mono-tech text-white/55">
          <span className="hidden sm:inline">DRAG TO ORBIT 360° • SCROLL TO ZOOM</span>
          <span className="sm:hidden">SWIPE TO ORBIT • PINCH ZOOM</span>
        </div>
      </div>

      {/* Controls Bar: Play/Pause, Slow-Mo, Timeline Scrubber, Muscle Highlight, Reset Camera */}
      <div className="px-4 py-3.5 border-t border-white/10 bg-[#0b0d13] flex flex-col gap-3">
        {/* Scrubber */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono-tech uppercase text-white/50 w-16">REP PHASE</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isScrubbing ? manualPhase : telemetry.cycle}
            onChange={(e) => {
              setIsScrubbing(true);
              setIsPlaying(false);
              setManualPhase(parseFloat(e.target.value));
            }}
            className="w-full accent-[#CCFF00] cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Play / Pause & Speed */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsScrubbing(false);
                setIsPlaying((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-mono-tech text-xs font-semibold bg-[#CCFF00] text-black hover:bg-[#d9ff33] transition cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </button>

            <div className="flex items-center gap-0.5 sm:gap-1 bg-white/5 border border-white/10 rounded-lg p-1">
              <Gauge className="hidden sm:block w-3.5 h-3.5 text-white/40 ml-1 mr-0.5" />
              {[
                { label: '0.25×', mobileLabel: '0.25×', val: 0.25 },
                { label: '0.5× SLOW', mobileLabel: '0.5×', val: 0.5 },
                { label: '1×', mobileLabel: '1×', val: 1 },
                { label: '1.5×', mobileLabel: '1.5×', val: 1.5 },
              ].map((opt) => (
                <button
                  key={opt.val}
                  onClick={() => {
                    setSpeed(opt.val);
                    setIsScrubbing(false);
                    setIsPlaying(true);
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-mono-tech transition cursor-pointer ${
                    speed === opt.val
                      ? 'bg-white/15 text-[#CCFF00] font-bold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <span className="hidden sm:inline">{opt.label}</span>
                  <span className="sm:hidden">{opt.mobileLabel}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Muscle Highlight Toggle & Reset Orbit */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowHighlight((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tech border transition cursor-pointer ${
                showHighlight
                  ? 'border-[#CCFF00]/40 bg-[#CCFF00]/10 text-[#CCFF00]'
                  : 'border-white/10 bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              MUSCLES {showHighlight ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => setCameraNonce((n) => n + 1)}
              title="Reset 3D Camera View"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono-tech border border-white/10 bg-white/5 text-white/70 hover:text-white hover:border-white/25 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              RESET VIEW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
