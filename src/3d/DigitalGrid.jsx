import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DigitalGrid({ isMobile = false }) {
  const gridRef = useRef();

  useFrame((state, delta) => {
    if (!gridRef.current) return;
    // Slow subtle forward movement to simulate flowing data horizon
    gridRef.current.position.z = (gridRef.current.position.z + delta * 0.4) % 2;
  });

  return (
    <group position={[0, -4.5, -5]} rotation={[-Math.PI / 2.3, 0, 0]}>
      <gridHelper
        ref={gridRef}
        args={[50, isMobile ? 25 : 50, '#00f0ff', '#1e293b']}
        position={[0, 0, 0]}
      >
        <lineBasicMaterial attach="material" color="#00f0ff" transparent opacity={0.18} />
      </gridHelper>
    </group>
  );
}
