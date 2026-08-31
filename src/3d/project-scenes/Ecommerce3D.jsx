import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function EcommerceObjects() {
  const groupRef = useRef();
  const box1Ref = useRef();
  const box2Ref = useRef();
  const box3Ref = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.4;
    
    // Floating boxes animation
    if (box1Ref.current) {
      box1Ref.current.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.15;
      box1Ref.current.rotation.y += delta * 0.6;
    }
    if (box2Ref.current) {
      box2Ref.current.position.y = -0.4 + Math.cos(state.clock.elapsedTime * 2.2) * 0.12;
      box2Ref.current.rotation.z += delta * 0.4;
    }
    if (box3Ref.current) {
      box3Ref.current.position.y = 0.2 + Math.sin(state.clock.elapsedTime * 1.8 + 1) * 0.14;
      box3Ref.current.rotation.x += delta * 0.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 3]} color="#00f0ff" intensity={3} />
      <pointLight position={[-3, -2, -2]} color="#3b82f6" intensity={2} />

      {/* Main Center Holographic Shopping Cube / Container */}
      <mesh ref={box1Ref} position={[0, 0.4, 0]}>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
        <meshStandardMaterial
          color="#00f0ff"
          transparent
          opacity={0.7}
          roughness={0.1}
          metalness={0.9}
          wireframe={false}
          emissive="#00f0ff"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Wireframe Outer Frame for Box 1 */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.15, 1.15, 1.15]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Orbiting Satellite Box 2 */}
      <mesh ref={box2Ref} position={[-1.2, -0.3, 0.6]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Orbiting Satellite Box 3 */}
      <mesh ref={box3Ref} position={[1.1, 0.1, -0.7]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#8b5cf6" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Digital Platform Disk / Transaction Ring */}
      <group ref={ringRef} position={[0, -1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[1.2, 1.6, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default function Ecommerce3D() {
  return (
    <div className="w-full h-full min-h-[220px]">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <EcommerceObjects />
      </Canvas>
    </div>
  );
}
