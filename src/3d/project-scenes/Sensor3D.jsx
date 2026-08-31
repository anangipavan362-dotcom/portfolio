import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import LazyCanvas from '../LazyCanvas';

function SensorObjects() {
  const groupRef = useRef();
  const ledRedRef = useRef();
  const ledIrRef = useRef();
  const waveLineRef = useRef();

  const wavePoints = useMemo(() => {
    const pts = [];
    const count = 70;
    for (let i = 0; i < count; i++) {
      const x = (i / count - 0.5) * 3.4;
      const peak = Math.exp(-Math.pow((i % 35 - 12) / 3.2, 2)) * 0.75;
      const dicrotic = Math.exp(-Math.pow((i % 35 - 20) / 4, 2)) * 0.38;
      const y = peak + dicrotic - 0.35;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, []);

  const waveGeometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(wavePoints), [wavePoints]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.28;

    // Smooth mouse responsiveness
    const targetX = state.pointer.x * 0.4;
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.03;

    if (ledRedRef.current) {
      const redPulse = 0.5 + Math.sin(state.clock.elapsedTime * 5.5) * 0.5;
      ledRedRef.current.material.emissiveIntensity = redPulse * 3.2;
    }
    if (ledIrRef.current) {
      const irPulse = 0.5 + Math.cos(state.clock.elapsedTime * 5.5) * 0.5;
      ledIrRef.current.material.emissiveIntensity = irPulse * 2.8;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      <ambientLight intensity={0.9} />
      <pointLight position={[2, 3, 2]} color="#10b981" intensity={3.5} />
      <pointLight position={[-2, -2, -2]} color="#00f0ff" intensity={2.5} />

      {/* PCB Platform */}
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[2.5, 0.1, 2.1]} />
        <meshStandardMaterial color="#064e3b" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* MAX30105 Sensor Module */}
      <mesh position={[0, -0.42, 0]}>
        <boxGeometry args={[1.25, 0.18, 1.05]} />
        <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Red Optical LED */}
      <mesh ref={ledRedRef} position={[-0.32, -0.3, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2.5} />
      </mesh>

      {/* IR Photodiode */}
      <mesh ref={ledIrRef} position={[0.32, -0.3, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, 16]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2.5} />
      </mesh>

      {/* Waveform Ribbon */}
      <line ref={waveLineRef} geometry={waveGeometry} position={[0, 0.55, 0]}>
        <lineBasicMaterial color="#10b981" linewidth={3} transparent opacity={0.9} />
      </line>

      {/* Optical Cone */}
      <mesh position={[0, 0.1, 0]}>
        <coneGeometry args={[0.7, 0.9, 16, 1, true]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export default function Sensor3D() {
  return (
    <div className="w-full h-full min-h-[200px]">
      <LazyCanvas camera={{ position: [0, 0.4, 3.8], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <SensorObjects />
      </LazyCanvas>
    </div>
  );
}
