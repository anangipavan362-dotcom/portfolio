import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function SkillsCore({ isMobile = false }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.3;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;

    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      coreRef.current.scale.set(pulse, pulse, pulse);
      coreRef.current.rotation.z -= delta * 0.4;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.5;
      ring1Ref.current.rotation.y += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.4;
      ring2Ref.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.9} />
      <pointLight position={[2, 2, 2]} color="#00f0ff" intensity={3} />
      <pointLight position={[-2, -2, -2]} color="#8b5cf6" intensity={2} />

      {/* Central Dodecahedron Core */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.7}
          emissive="#00f0ff"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Inner Singularity */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Gyroscopic Orbital Rings */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[1.15, 0.015, 16, 48]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
        </mesh>
      </group>

      <group ref={ring2Ref}>
        <mesh>
          <torusGeometry args={[1.35, 0.012, 16, 48]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}
