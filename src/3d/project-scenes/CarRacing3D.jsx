import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import LazyCanvas from '../LazyCanvas';

function CarRacingObjects() {
  const groupRef = useRef();
  const carRef = useRef();
  const trackRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (carRef.current) {
      carRef.current.position.x = Math.sin(state.clock.elapsedTime * 2.2) * 0.35;
      carRef.current.rotation.z = -Math.sin(state.clock.elapsedTime * 2.2) * 0.12;
      carRef.current.position.y = 0.04 + Math.sin(state.clock.elapsedTime * 9) * 0.015;
    }

    if (trackRef.current) {
      trackRef.current.position.z = (trackRef.current.position.z + delta * 3.8) % 2;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.2, 0, 0]}>
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 3, 3]} color="#ec4899" intensity={3} />
      <pointLight position={[-2, 2, 3]} color="#00f0ff" intensity={2} />

      {/* Cyberpunk Low-Poly Racing Car */}
      <group ref={carRef} position={[0, 0, 0.4]}>
        {/* Chassis */}
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.85, 0.22, 1.7]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
        </mesh>

        {/* Cockpit Glass */}
        <mesh position={[0, 0.32, -0.1]}>
          <boxGeometry args={[0.55, 0.2, 0.85]} />
          <meshStandardMaterial color="#00f0ff" transparent opacity={0.6} roughness={0.1} metalness={0.9} />
        </mesh>

        {/* Rear Wing */}
        <mesh position={[0, 0.42, 0.7]}>
          <boxGeometry args={[0.9, 0.05, 0.22]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.6} />
        </mesh>

        {/* Headlights */}
        <mesh position={[-0.28, 0.14, -0.87]}>
          <boxGeometry args={[0.16, 0.07, 0.05]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh position={[0.28, 0.14, -0.87]}>
          <boxGeometry args={[0.16, 0.07, 0.05]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>

        {/* Taillights */}
        <mesh position={[-0.28, 0.16, 0.87]}>
          <boxGeometry args={[0.18, 0.07, 0.05]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
        <mesh position={[0.28, 0.16, 0.87]}>
          <boxGeometry args={[0.18, 0.07, 0.05]} />
          <meshBasicMaterial color="#ec4899" />
        </mesh>
      </group>

      {/* Endless Grid Track */}
      <group ref={trackRef} position={[0, -0.15, 0]}>
        <gridHelper args={[8, 16, '#ec4899', '#3b82f6']} position={[0, 0, 0]}>
          <lineBasicMaterial attach="material" color="#ec4899" transparent opacity={0.35} />
        </gridHelper>
      </group>
    </group>
  );
}

export default function CarRacing3D() {
  return (
    <div className="w-full h-full min-h-[200px]">
      <LazyCanvas camera={{ position: [0, 1.8, 3.4], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <CarRacingObjects />
      </LazyCanvas>
    </div>
  );
}
