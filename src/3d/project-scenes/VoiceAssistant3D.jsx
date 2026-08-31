import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import LazyCanvas from '../LazyCanvas';

function VoiceAssistantObjects() {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.3;

    // Smooth mouse responsiveness
    const targetX = state.pointer.x * 0.4;
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.03;

    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 5.5) * 0.15;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.65;
      ring1Ref.current.rotation.y += delta * 0.28;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.75;
      ring2Ref.current.rotation.z += delta * 0.35;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.55;
      ring3Ref.current.rotation.x -= delta * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.8} />
      <pointLight position={[2, 3, 2]} color="#8b5cf6" intensity={3.5} />
      <pointLight position={[-2, -2, -2]} color="#00f0ff" intensity={2} />

      {/* Voice Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.68, 32, 32]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.85}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Acoustic Orb Mesh Cage */}
      <mesh>
        <sphereGeometry args={[0.88, 16, 16]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Equalizer Frequency Rings */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[1.28, 0.018, 16, 64]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.7} />
        </mesh>
      </group>

      <group ref={ring2Ref}>
        <mesh>
          <torusGeometry args={[1.58, 0.014, 16, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.5} />
        </mesh>
      </group>

      <group ref={ring3Ref}>
        <mesh>
          <torusGeometry args={[1.88, 0.01, 16, 64]} />
          <meshBasicMaterial color="#ec4899" transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

export default function VoiceAssistant3D() {
  return (
    <div className="w-full h-full min-h-[200px]">
      <LazyCanvas camera={{ position: [0, 0, 3.8], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <VoiceAssistantObjects />
      </LazyCanvas>
    </div>
  );
}
