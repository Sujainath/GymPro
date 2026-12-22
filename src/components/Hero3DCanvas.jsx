import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_POSITIONS = (() => {
  const arr = new Float32Array(160 * 3);
  for (let i = 0; i < 160; i++) {
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const s2 = Math.sin(i * 78.233) * 43758.5453;
    const s3 = Math.sin(i * 39.425) * 43758.5453;
    arr[i * 3] = (s1 - Math.floor(s1) - 0.5) * 14;
    arr[i * 3 + 1] = (s2 - Math.floor(s2) - 0.5) * 8;
    arr[i * 3 + 2] = (s3 - Math.floor(s3) - 0.5) * 6;
  }
  return arr;
})();

function HexDumbbell({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef();

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.x = 0.38 + Math.sin(t * 0.7) * 0.14 + mouse.y * 0.25;
      groupRef.current.rotation.y = t * 0.45 + mouse.x * 0.35;
      groupRef.current.rotation.z = -0.32 + Math.cos(t * 0.5) * 0.08;
    }
  });

  const headX = 0.88;

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Knurled Brushed Chrome Handle */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.095, 0.095, 1.55, 24]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Center Ergonomic Grip Sleeve */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.112, 0.112, 0.68, 24]} />
        <meshStandardMaterial color="#181b24" metalness={0.65} roughness={0.45} />
      </mesh>

      {/* Left & Right Hexagonal Weighted Heads */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * headX, 0, 0]}>
          {/* Inner Chrome Collar */}
          <mesh position={[-side * 0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.17, 0.17, 0.1, 24]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Main Hex Rubber/Obsidian Weight Block */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.56, 0.56, 0.42, 6]} />
            <meshStandardMaterial color="#141720" metalness={0.45} roughness={0.42} />
          </mesh>

          {/* Outer Beveled Hex Cap */}
          <mesh position={[side * 0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.45, 0.56, 0.08, 6]} />
            <meshStandardMaterial color="#1d2230" metalness={0.55} roughness={0.35} />
          </mesh>

          {/* Inner Bevel */}
          <mesh position={[-side * 0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.56, 0.46, 0.07, 6]} />
            <meshStandardMaterial color="#1d2230" metalness={0.55} roughness={0.35} />
          </mesh>

          {/* Glowing Neon Lime Calibrated Trim Ring */}
          <mesh position={[side * 0.285, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.31, 0.022, 12, 32]} />
            <meshStandardMaterial
              color="#CCFF00"
              emissive="#CCFF00"
              emissiveIntensity={1.25}
            />
          </mesh>

          {/* Center Chrome End-Cap Plate */}
          <mesh position={[side * 0.285, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.03, 20]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CalibratedWeightPlate({ position = [0, 0, 0], scale = 1 }) {
  const plateRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (plateRef.current) {
      plateRef.current.rotation.y = -t * 0.35;
      plateRef.current.rotation.x = 0.55 + Math.sin(t * 0.6) * 0.12;
    }
  });

  return (
    <group ref={plateRef} position={position} scale={scale}>
      {/* Main Matte Obsidian Plate */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.72, 0.72, 0.14, 36]} />
        <meshStandardMaterial color="#13161f" metalness={0.5} roughness={0.38} />
      </mesh>
      {/* Outer Bumper Lip */}
      <mesh>
        <torusGeometry args={[0.7, 0.06, 16, 40]} />
        <meshStandardMaterial color="#1c202c" metalness={0.55} roughness={0.32} />
      </mesh>
      {/* Electric Orange Calibration Ring */}
      <mesh position={[0, 0, 0.075]}>
        <torusGeometry args={[0.48, 0.02, 12, 40]} />
        <meshStandardMaterial color="#FF5500" emissive="#FF5500" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0, 0, -0.075]}>
        <torusGeometry args={[0.48, 0.02, 12, 40]} />
        <meshStandardMaterial color="#FF5500" emissive="#FF5500" emissiveIntensity={1.1} />
      </mesh>
      {/* Chrome Center Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.16, 24]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
      </mesh>
    </group>
  );
}

function KettlebellProp({ position = [0, 0, 0], scale = 1 }) {
  const kbRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (kbRef.current) {
      kbRef.current.rotation.y = t * 0.42;
      kbRef.current.rotation.z = Math.sin(t * 0.8) * 0.12;
    }
  });

  return (
    <group ref={kbRef} position={position} scale={scale}>
      {/* Spherical Bell */}
      <mesh>
        <sphereGeometry args={[0.38, 28, 28]} />
        <meshStandardMaterial color="#161922" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Neon Lime Identification Ring */}
      <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.355, 0.018, 12, 32]} />
        <meshStandardMaterial color="#CCFF00" emissive="#CCFF00" emissiveIntensity={1.15} />
      </mesh>
      {/* Curved Steel Handle */}
      <mesh position={[0, 0.36, 0]}>
        <torusGeometry args={[0.22, 0.052, 14, 32, Math.PI]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.22} />
      </mesh>
    </group>
  );
}

function FloatingGymEquipment() {
  const particlesRef = useRef();
  const { size } = useThree();
  const isMobile = size.width < 768;

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.03;
    }
  });

  return (
    <>
      {/* Main Hero 3D Hex Dumbbell */}
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
        <HexDumbbell
          position={isMobile ? [0.55, 1.35, -1.6] : [2.05, 0.55, -0.4]}
          scale={isMobile ? 0.72 : 1.15}
        />
      </Float>

      {/* Secondary Calibrated Weight Plate */}
      {!isMobile && (
        <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.5}>
          <CalibratedWeightPlate position={[3.35, -0.45, -1.3]} scale={0.92} />
        </Float>
      )}

      {/* Accent Matte Kettlebell */}
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.4}>
        <KettlebellProp
          position={isMobile ? [-0.85, 1.45, -2.0] : [0.9, -0.65, -1.2]}
          scale={isMobile ? 0.55 : 0.82}
        />
      </Float>

      {/* Ambient Floating Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_POSITIONS.length / 3}
            array={PARTICLE_POSITIONS}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#CCFF00"
          transparent
          opacity={0.42}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export default function Hero3DCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 opacity-85">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5.5], fov: 46 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 5]} intensity={2.2} color="#ffffff" />
        <pointLight position={[3.5, 2.5, 3]} intensity={2.4} color="#CCFF00" />
        <pointLight position={[-2, -2, 3]} intensity={1.4} color="#FF5500" />
        <FloatingGymEquipment />
      </Canvas>
    </div>
  );
}
