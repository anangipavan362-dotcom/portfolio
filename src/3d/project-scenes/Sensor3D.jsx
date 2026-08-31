import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function SensorObjects() {
  const groupRef = useRef();
  const ledRedRef = useRef();
  const ledIrRef = useRef();
  const waveLineRef = useRef();

  // Generate 3D Waveform points for PPG signal
  const wavePoints = useMemo(() => {
    const pts = [];
    const count = 60;
    for (let i = 0; i < count; i++) {
      const x = (i / count - 0.5) * 3.2;
      // Synthesize a typical PPG biosignal pulse shape
      const phase = (i / count) * Math.PI * 4;
      const peak = Math.exp(-Math.pow((i % 30 - 10) / 3, 2)) * 0.7;
      const dicrotic = Math.exp(-Math.pow((i % 30 - 18) / 4, 2)) * 0.35;
      const y = peak + dicrotic - 0.3;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, []);

  const waveGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry().setFromPoints(wavePoints);
    return geom;
  }, [wavePoints]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.3;

    // Pulsing LEDs (Red & IR simulation)
    if (ledRedRef.current) {
      const redPulse = 0.5 + Math.sin(state.clock.elapsedTime * 5) * 0.5;
      ledRedRef.current.material.emissiveIntensity = redPulse * 3;
    }
    if (ledIrRef.current) {
      const irPulse = 0.5 + Math.cos(state.clock.elapsedTime * 5) * 0.5;
      ledIrRef.current.material.emissiveIntensity = irPulse * 2.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      <ambientLight intensity={0.7} />
      <pointLight position={[2, 3, 2]} color="#10b981" intensity={3} />
      <pointLight position={[-2, -2, -2]} color="#00f0ff" intensity={2} />

      {/* PCB Base Platform */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[2.4, 0.1, 2.0]} />
        <meshStandardMaterial color="#064e3b" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Sensor Chip Housing (MAX30105 Optical Module) */}
      <mesh position={[0, -0.45, 0]}>
        <boxGeometry args={[1.2, 0.2, 1.0]} />
        <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Red Optical LED Emitter */}
      <mesh ref={ledRedRef} position={[-0.3, -0.32, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.08, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2.5} />
      </mesh>

      {/* IR Optical Photodiode Emitter */}
      <mesh ref={ledIrRef} position={[0.3, -0.32, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.08, 16]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2.5} />
      </mesh>

      {/* Floating 3D PPG Waveform Ribbon */}
      <line ref={waveLineRef} geometry={waveGeometry} position={[0, 0.6, 0]}>
        <lineBasicMaterial color="#10b981" linewidth={3} transparent opacity={0.9} />
      </line>

      {/* Floating Sensor Rays */}
      <mesh position={[0, 0.1, 0]}>
        <coneGeometry args={[0.7, 0.9, 16, 1, true]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export default function Sensor3D() {
  return (
    <div className="w-full h-full min-h-[220px]">
      <Canvas camera={{ position: [0, 0.5, 3.8], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <SensorObjects />
      </Canvas>
    </div>
  );
}
