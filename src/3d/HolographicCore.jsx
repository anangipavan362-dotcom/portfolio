import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function HolographicCore({ isMobile = false }) {
  const outerCubeRef = useRef();
  const innerPolyRef = useRef();
  const ringRef = useRef();
  const particlesRef = useRef();

  useFrame((state, delta) => {
    if (outerCubeRef.current) {
      outerCubeRef.current.rotation.x += delta * 0.25;
      outerCubeRef.current.rotation.y += delta * 0.35;
    }
    if (innerPolyRef.current) {
      innerPolyRef.current.rotation.x -= delta * 0.4;
      innerPolyRef.current.rotation.z += delta * 0.3;
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.08;
      innerPolyRef.current.scale.set(s, s, s);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.5;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Ambient and local lights */}
      <pointLight position={[2, 3, 2]} color="#00f0ff" intensity={3} distance={10} />
      <pointLight position={[-2, -3, -2]} color="#8b5cf6" intensity={3} distance={10} />

      {/* Outer Wireframe Cube */}
      <mesh ref={outerCubeRef}>
        <boxGeometry args={[2.2, 2.2, 2.2]} />
        <meshStandardMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.45}
          emissive="#00f0ff"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Middle Holographic Shield (Octahedron) */}
      <mesh ref={innerPolyRef}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial
          color="#8b5cf6"
          transparent
          opacity={0.6}
          roughness={0.1}
          metalness={0.9}
          emissive="#8b5cf6"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Floating Data Ring */}
      <group ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <mesh>
          <torusGeometry args={[2.0, 0.02, 16, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.6} />
        </mesh>
      </group>
    </group>
  );
}
