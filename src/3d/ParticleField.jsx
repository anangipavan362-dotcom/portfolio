import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField({ count = 220, isMobile = false }) {
  const pointsRef = useRef();
  const particleCount = isMobile ? 70 : count;

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const sz = new Float32Array(particleCount);

    const color1 = new THREE.Color('#00f0ff');
    const color2 = new THREE.Color('#8b5cf6');
    const color3 = new THREE.Color('#38bdf8');
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25 - 3;

      const mixRatio = Math.random();
      if (mixRatio < 0.5) {
        tempColor.lerpColors(color1, color2, mixRatio * 2);
      } else {
        tempColor.lerpColors(color2, color3, (mixRatio - 0.5) * 2);
      }

      col[i * 3] = tempColor.r;
      col[i * 3 + 1] = tempColor.g;
      col[i * 3 + 2] = tempColor.b;

      sz[i] = 0.05 + Math.random() * 0.12;
    }

    return [pos, col, sz];
  }, [particleCount]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.rotation.x += delta * 0.01;

    const targetX = state.pointer.x * 0.2;
    const targetY = state.pointer.y * 0.2;
    pointsRef.current.position.x = THREE.MathUtils.damp(pointsRef.current.position.x, targetX, 2, delta);
    pointsRef.current.position.y = THREE.MathUtils.damp(pointsRef.current.position.y, -targetY, 2, delta);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.08 : 0.12}
        vertexColors
        transparent
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
