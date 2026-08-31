import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function VoiceAssistantObjects() {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.3;

    // Pulsing audio core
    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 6) * 0.15;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }

    // Audio Frequency Waves (Orbiting expanding rings)
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.7;
      ring1Ref.current.rotation.y += delta * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.8;
      ring2Ref.current.rotation.z += delta * 0.4;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.6;
      ring3Ref.current.rotation.x -= delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.7} />
      <pointLight position={[2, 3, 2]} color="#8b5cf6" intensity={3.5} />
      <pointLight position={[-2, -2, -2]} color="#00f0ff" intensity={2} />

      {/* Central Audio / Voice Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Wireframe Microphone / Acoustic Orb Cage */}
      <mesh>
        <sphereGeometry args={[0.9, 16, 16]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Concentric Frequency Sound Wave Rings */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[1.3, 0.02, 16, 64]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.7} />
        </mesh>
      </group>

      <group ref={ring2Ref}>
        <mesh>
          <torusGeometry args={[1.6, 0.015, 16, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.5} />
        </mesh>
      </group>

      <group ref={ring3Ref}>
        <mesh>
          <torusGeometry args={[1.9, 0.012, 16, 64]} />
          <meshBasicMaterial color="#ec4899" transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

export default function VoiceAssistant3D() {
  return (
    <div className="w-full h-full min-h-[220px]">
      <Canvas camera={{ position: [0, 0, 4.0], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <VoiceAssistantObjects />
      </Canvas>
    </div>
  );
}
