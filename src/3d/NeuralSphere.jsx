import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function NeuralSphere({ isMobile = false }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const innerCoreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const pulsesRef = useRef();

  const nodeCount = isMobile ? 90 : 180;
  const radius = isMobile ? 2.2 : 2.8;
  const maxDistance = isMobile ? 1.35 : 1.52;
  const pulseCount = isMobile ? 25 : 55;

  // Generate nodes on sphere using Fibonacci distribution & calculate proximity links
  const { nodePositions, linePositions, lineColors, linePairs } = useMemo(() => {
    const nodes = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2; // from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const jitter = 0.88 + Math.random() * 0.24;
      const x = Math.cos(theta) * radiusAtY * radius * jitter;
      const py = y * radius * jitter;
      const z = Math.sin(theta) * radiusAtY * radius * jitter;

      nodes.push(new THREE.Vector3(x, py, z));
    }

    const lineCoords = [];
    const lineCol = [];
    const pairs = [];
    const colorCyan = new THREE.Color('#00f0ff');
    const colorPurple = new THREE.Color('#8b5cf6');
    const colorBlue = new THREE.Color('#38bdf8');

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < maxDistance) {
          lineCoords.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lineCoords.push(nodes[j].x, nodes[j].y, nodes[j].z);
          pairs.push({ from: nodes[i], to: nodes[j], dist });

          const mixVal = Math.random();
          const col = mixVal < 0.5 
            ? colorCyan.clone().lerp(colorPurple, mixVal * 2) 
            : colorPurple.clone().lerp(colorBlue, (mixVal - 0.5) * 2);
          
          lineCol.push(col.r, col.g, col.b);
          lineCol.push(col.r, col.g, col.b);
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
      lineColors: new Float32Array(lineCol),
      linePairs: pairs
    };
  }, [nodeCount, radius, maxDistance]);

  // Synaptic pulse packets traveling along random connections
  const pulses = useMemo(() => {
    const p = [];
    for (let i = 0; i < pulseCount; i++) {
      const pair = linePairs[Math.floor(Math.random() * linePairs.length)] || { from: new THREE.Vector3(), to: new THREE.Vector3() };
      p.push({
        from: pair.from,
        to: pair.to,
        progress: Math.random(),
        speed: 0.35 + Math.random() * 0.65
      });
    }
    return p;
  }, [linePairs, pulseCount]);

  const pulsePositions = useMemo(() => new Float32Array(pulseCount * 3), [pulseCount]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Smooth baseline rotation
    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x += delta * 0.04;

    // Smooth mouse responsiveness (inertial parallax)
    const targetX = state.pointer.x * 0.45;
    const targetY = state.pointer.y * 0.45;
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, groupRef.current.rotation.y + (targetX * 0.05), 4, delta);
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, groupRef.current.rotation.x + (-targetY * 0.05), 4, delta);

    // Core pulsing & counter-rotation
    if (coreRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.06;
      coreRef.current.scale.set(scale, scale, scale);
      coreRef.current.rotation.y -= delta * 0.3;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.x += delta * 0.35;
      innerCoreRef.current.rotation.z -= delta * 0.25;
    }

    // Orbital Rings Rotations
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.2;
      ring1Ref.current.rotation.x += delta * 0.09;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.24;
      ring2Ref.current.rotation.z -= delta * 0.12;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.28;
      ring3Ref.current.rotation.y += delta * 0.16;
    }

    // Animate synaptic pulses
    if (pulsesRef.current) {
      const posAttr = pulsesRef.current.geometry.attributes.position;
      for (let i = 0; i < pulses.length; i++) {
        const item = pulses[i];
        item.progress += delta * item.speed;
        if (item.progress > 1) {
          item.progress = 0;
          const nextPair = linePairs[Math.floor(Math.random() * linePairs.length)];
          if (nextPair) {
            item.from = nextPair.from;
            item.to = nextPair.to;
          }
        }
        const currentPos = new THREE.Vector3().lerpVectors(item.from, item.to, item.progress);
        posAttr.setXYZ(i, currentPos.x, currentPos.y, currentPos.z);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Core Pulsing Polyhedral Matrix */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[radius * 0.45, 1]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.4}
          roughness={0.15}
          metalness={0.85}
        />
      </mesh>

      {/* 2. Inner Glowing Singularity */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[radius * 0.24, 0]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.7} />
      </mesh>

      {/* 3. Synaptic Nodes (Points) */}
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

      {/* 4. Synaptic Pulse Packets */}
      <points ref={pulsesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={pulseCount}
            array={pulsePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.22 : 0.3}
          color="#ffffff"
          transparent
          opacity={1.0}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 5. Synaptic Connecting Lines */}
      {linePositions.length > 0 && (
        <lineSegments>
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
            opacity={0.36}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>
      )}

      {/* 6. Orbital Cyber Rings with Satellite Indicators */}
      <group ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.35, 0.012, 16, 80]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.45} />
        </mesh>
        <mesh position={[radius * 1.35, 0, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
      </group>

      <group ref={ring2Ref} rotation={[-Math.PI / 3, Math.PI / 6, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.5, 0.01, 16, 80]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
        </mesh>
        <mesh position={[0, radius * 1.5, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>
      </group>

      <group ref={ring3Ref} rotation={[Math.PI / 6, -Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.65, 0.008, 16, 80]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}
