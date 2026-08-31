import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import LazyCanvas from '../LazyCanvas';

function EcommerceObjects() {
  const groupRef = useRef();
  const box1Ref = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.35;

    // Smooth mouse responsiveness
    const targetX = state.pointer.x * 0.4;
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.03;

    // Floating boxes animation with smooth cosine easing
    if (box1Ref.current) {
      box1Ref.current.position.y = 0.35 + Math.sin(state.clock.elapsedTime * 2.2) * 0.12;
      box1Ref.current.rotation.y += delta * 0.5;
    }
    if (box2Ref.current) {
      box2Ref.current.position.y = -0.3 + Math.cos(state.clock.elapsedTime * 2.0) * 0.1;
      box2Ref.current.rotation.z += delta * 0.35;
    }
    if (box3Ref.current) {
      box3Ref.current.position.y = 0.1 + Math.sin(state.clock.elapsedTime * 1.8 + 1) * 0.1;
      box3Ref.current.rotation.x += delta * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.9} />
      <pointLight position={[3, 3, 3]} color="#00f0ff" intensity={3.5} />
      <pointLight position={[-3, -2, -2]} color="#3b82f6" intensity={2.5} />

      {/* Main Center Holographic Shopping Cube */}
      <mesh ref={box1Ref} position={[0, 0.35, 0]}>
        <boxGeometry args={[1.15, 1.15, 1.15]} />
        <meshStandardMaterial
          color="#00f0ff"
          transparent
          opacity={0.65}
          roughness={0.1}
          metalness={0.9}
          emissive="#00f0ff"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Wireframe Outer Frame */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[1.22, 1.22, 1.22]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Orbiting Satellite Box 2 */}
      <mesh ref={box2Ref} position={[-1.25, -0.2, 0.6]}>
        <boxGeometry args={[0.52, 0.52, 0.52]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Orbiting Satellite Box 3 */}
      <mesh ref={box3Ref} position={[1.15, 0.1, -0.7]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial color="#8b5cf6" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Digital Platform Disk */}
      <group ref={ringRef} position={[0, -1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[1.2, 1.65, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.35} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default function Ecommerce3D() {
  return (
    <div className="w-full h-full min-h-[200px]">
      <LazyCanvas camera={{ position: [0, 0, 4.0], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <EcommerceObjects />
      </LazyCanvas>
    </div>
  );
}
