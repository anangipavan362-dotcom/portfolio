import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import NeuralSphere from './NeuralSphere';
import ParticleField from './ParticleField';
import DigitalGrid from './DigitalGrid';

export default function Scene3D({ isMobile = false }) {
  return (
    <div className="absolute inset-0 pointer-events-auto z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 8.5 : 7.5], fov: 45 }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true
        }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-4, 4, 3]} color="#00f0ff" intensity={2.5} distance={15} />
          <pointLight position={[4, -3, 2]} color="#8b5cf6" intensity={2.5} distance={15} />

          {/* 3D Objects */}
          <NeuralSphere isMobile={isMobile} />
          <ParticleField count={isMobile ? 80 : 220} isMobile={isMobile} />
          <DigitalGrid isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
