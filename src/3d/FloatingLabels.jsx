import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';

const labelsData = [
  { text: "AI / ML", position: [-3.0, 1.8, 0.5], color: "#00f0ff", speed: 1.2 },
  { text: "CODE", position: [2.8, 2.2, -0.8], color: "#38bdf8", speed: 1.0 },
  { text: "DATA", position: [-2.6, -1.9, 0.8], color: "#8b5cf6", speed: 1.4 },
  { text: "SYSTEMS", position: [2.9, -1.6, -0.4], color: "#10b981", speed: 0.9 },
  { text: "PYTHON", position: [0.2, 3.1, 0.2], color: "#a855f7", speed: 1.1 },
  { text: "C++", position: [-3.2, 0.2, -1.2], color: "#00f0ff", speed: 1.3 },
  { text: "DBMS", position: [3.1, 0.4, 1.1], color: "#38bdf8", speed: 1.0 },
];

export default function FloatingLabels({ isMobile = false }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.x * 0.3;
    const targetY = state.pointer.y * 0.3;
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetX, 3, delta);
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, -targetY, 3, delta);
  });

  if (isMobile) return null; // Keep mobile scene clean & fast

  return (
    <group ref={groupRef}>
      {labelsData.map((item, idx) => (
        <Float
          key={item.text}
          speed={item.speed}
          rotationIntensity={0.2}
          floatIntensity={0.6}
          position={item.position}
        >
          <Html
            center
            distanceFactor={10}
            zIndexRange={[100, 0]}
            transform
            sprite
          >
            <div className="select-none pointer-events-none px-2.5 py-1 rounded-md bg-slate-950/80 border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.8)] flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <span
                className="w-1.5 h-1.5 rounded-full shadow-[0_0_6px_currentColor]"
                style={{ backgroundColor: item.color, color: item.color }}
              />
              <span
                className="font-mono text-[10px] font-bold tracking-wider"
                style={{ color: item.color }}
              >
                {item.text}
              </span>
            </div>
          </Html>
        </Float>
      ))}
    </group>
  );
}
