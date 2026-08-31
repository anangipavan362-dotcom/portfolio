import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NeuralSphere({ isMobile = false }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const linesRef = useRef();

  const nodeCount = isMobile ? 70 : 130;
  const radius = isMobile ? 2.0 : 2.6;
  const maxDistance = isMobile ? 1.3 : 1.45;

  // Generate nodes on sphere using Fibonacci distribution
  const { nodePositions, linePositions, lineColors } = useMemo(() => {
    const nodes = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const jitter = 0.85 + Math.random() * 0.3;
      const x = Math.cos(theta) * radiusAtY * radius * jitter;
      const py = y * radius * jitter;
      const z = Math.sin(theta) * radiusAtY * radius * jitter;

      nodes.push(new THREE.Vector3(x, py, z));
    }

    // Connect nodes that are within maxDistance
    const lineCoords = [];
    const lineCol = [];
    const colorA = new THREE.Color('#00f0ff');
    const colorB = new THREE.Color('#8b5cf6');

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < maxDistance) {
          lineCoords.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lineCoords.push(nodes[j].x, nodes[j].y, nodes[j].z);

          const alpha = 1 - dist / maxDistance;
          const mixCol = colorA.clone().lerp(colorB, Math.random());
          lineCol.push(mixCol.r, mixCol.g, mixCol.b);
          lineCol.push(mixCol.r, mixCol.g, mixCol.b);
        }
      }
    }

    const flatNodes = new Float32Array(nodes.length * 3);
    for (let i = 0; i < nodes.length; i++) {
      flatNodes[i * 3] = nodes[i].x;
      flatNodes[i * 3 + 1] = nodes[i].y;
      flatNodes[i * 3 + 2] = nodes[i].z;
    }

    return {
      nodePositions: flatNodes,
      linePositions: new Float32Array(lineCoords),
      lineColors: new Float32Array(lineCol)
    };
  }, [nodeCount, radius, maxDistance]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth base rotation
    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.rotation.x += delta * 0.04;

    // Mouse responsiveness (gentle parallax)
    const targetX = (state.pointer.x * 0.4);
    const targetY = (state.pointer.y * 0.4);
    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.05;

    // Inner Core Pulsing
    if (coreRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.06;
      coreRef.current.scale.set(scale, scale, scale);
      coreRef.current.rotation.y -= delta * 0.2;
    }

    // Orbital Rings Counter-Rotations
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.15;
      ring1Ref.current.rotation.x += delta * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.18;
      ring2Ref.current.rotation.z -= delta * 0.08;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.22;
      ring3Ref.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Core Pulsing Inner Hologram */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[radius * 0.45, 32, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.35}
          wireframe={true}
        />
      </mesh>

      {/* 2. Inner Glowing Singularity */}
      <mesh>
        <sphereGeometry args={[radius * 0.18, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* 3. Synaptic Nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodePositions.length / 3}
            array={nodePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.14 : 0.18}
          color="#00f0ff"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 4. Synaptic Connecting Lines */}
      {linePositions.length > 0 && (
        <lineSegments ref={linesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={linePositions.length / 3}
              array={linePositions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={lineColors.length / 3}
              array={lineColors}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={0.38}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>
      )}

      {/* 5. Orbital Cyber Rings */}
      <group ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.35, 0.015, 16, 64]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} />
        </mesh>
      </group>

      <group ref={ring2Ref} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.5, 0.012, 16, 64]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.35} />
        </mesh>
      </group>

      <group ref={ring3Ref} rotation={[Math.PI / 6, -Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.65, 0.01, 16, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.25} />
        </mesh>
      </group>
    </group>
  );
}
