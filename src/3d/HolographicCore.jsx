import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function HolographicCore({ isMobile = false }) {
  const groupRef = useRef();
  const cube1Ref = useRef();
  const cube2Ref = useRef();
  const octaRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Base smooth rotation with mouse tracking
    groupRef.current.rotation.y += delta * 0.25;
    groupRef.current.rotation.x += delta * 0.08;

    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.35;
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, groupRef.current.rotation.y + (targetX * 0.04), 4, delta);
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, groupRef.current.rotation.x + (-targetY * 0.04), 4, delta);

    if (cube1Ref.current) {
      cube1Ref.current.rotation.x += delta * 0.4;
      cube1Ref.current.rotation.y += delta * 0.3;
    }

    if (cube2Ref.current) {
      cube2Ref.current.rotation.y -= delta * 0.35;
      cube2Ref.current.rotation.z += delta * 0.25;
    }

    if (octaRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.12;
      octaRef.current.scale.set(pulse, pulse, pulse);
      octaRef.current.rotation.z -= delta * 0.5;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.2;
      ringRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.9} />
      <pointLight position={[3, 4, 3]} color="#00f0ff" intensity={3.5} />
      <pointLight position={[-3, -3, -2]} color="#8b5cf6" intensity={3} />

      {/* Outer Holographic Glass Hypercube */}
      <mesh ref={cube1Ref}>
        <boxGeometry args={[1.7, 1.7, 1.7]} />
        <meshStandardMaterial
          color="#00f0ff"
          transparent
          opacity={0.35}
          wireframe
          roughness={0.1}
          metalness={0.9}
          emissive="#00f0ff"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Middle Rotating Lattice */}
      <mesh ref={cube2Ref}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial
          color="#8b5cf6"
          transparent
          opacity={0.5}
          wireframe
          roughness={0.2}
          metalness={0.8}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Inner Glowing Singularity Core */}
      <mesh ref={octaRef}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#00f0ff"
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Orbital Cyber Ring */}
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.95, 0.015, 16, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.5} />
        </mesh>
        <mesh position={[1.95, 0, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  );
}
