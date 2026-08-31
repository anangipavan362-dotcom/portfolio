import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function CarRacingObjects() {
  const groupRef = useRef();
  const carRef = useRef();
  const trackRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // Racing car subtle steering / drift motion
    if (carRef.current) {
      carRef.current.position.x = Math.sin(state.clock.elapsedTime * 2.5) * 0.4;
      carRef.current.rotation.z = -Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      carRef.current.position.y = 0.05 + Math.sin(state.clock.elapsedTime * 10) * 0.02; // engine vibration
    }

    // Road speed grid animation
    if (trackRef.current) {
      trackRef.current.position.z = (trackRef.current.position.z + delta * 4) % 2;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.2, 0, 0]}>
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 3, 3]} color="#ec4899" intensity={3} />
      <pointLight position={[-2, 2, 3]} color="#00f0ff" intensity={2} />

      {/* Cyberpunk Low-Poly Racing Car Model */}
      <group ref={carRef} position={[0, 0, 0.4]}>
        {/* Car Main Body Chassis */}
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.9, 0.25, 1.8]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Cockpit / Cabin */}
        <mesh position={[0, 0.35, -0.1]}>
          <boxGeometry args={[0.6, 0.22, 0.9]} />
          <meshStandardMaterial color="#00f0ff" transparent opacity={0.6} roughness={0.1} metalness={0.9} />
        </mesh>

        {/* Rear Wing / Spoiler */}
        <mesh position={[0, 0.45, 0.75]}>
          <boxGeometry args={[0.95, 0.06, 0.25]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.6} />
        </mesh>

        {/* Neon Headlights */}
        <mesh position={[-0.3, 0.15, -0.92]}>
          <boxGeometry args={[0.18, 0.08, 0.05]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh position={[0.3, 0.15, -0.92]}>
          <boxGeometry args={[0.18, 0.08, 0.05]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* Neon Taillights */}
        <mesh position={[-0.3, 0.18, 0.92]}>
          <boxGeometry args={[0.2, 0.08, 0.05]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
        <mesh position={[0.3, 0.18, 0.92]}>
          <boxGeometry args={[0.2, 0.08, 0.05]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>

        {/* 4 Glowing Wheels */}
        <mesh position={[-0.48, 0.05, -0.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.48, 0.05, -0.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[-0.48, 0.05, 0.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.48, 0.05, 0.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
      </group>

      {/* Endless Speed Grid Raceway Track */}
      <group ref={trackRef} position={[0, -0.15, 0]}>
        <gridHelper args={[8, 16, '#ec4899', '#3b82f6']} position={[0, 0, 0]}>
          <lineBasicMaterial attach="material" color="#ec4899" transparent opacity={0.4} />
        </gridHelper>
      </group>
    </group>
  );
}

export default function CarRacing3D() {
  return (
    <div className="w-full h-full min-h-[220px]">
      <Canvas camera={{ position: [0, 1.8, 3.5], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <CarRacingObjects />
      </Canvas>
    </div>
  );
}
