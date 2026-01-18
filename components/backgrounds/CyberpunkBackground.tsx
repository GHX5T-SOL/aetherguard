'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function CircuitGrid() {
  const gridRef = useRef<THREE.Group>(null);
  const lines: Array<{ start: [number, number, number]; end: [number, number, number] }> = [];

  // Generate circuit-like grid lines
  for (let i = -10; i <= 10; i++) {
    for (let j = -10; j <= 10; j++) {
      if (Math.random() > 0.7) {
        const x = i * 2;
        const z = j * 2;
        const y = 0;
        
        // Horizontal lines
        if (Math.random() > 0.5) {
          lines.push({
            start: [x, y, z],
            end: [x + 2, y, z],
          });
        }
        // Vertical lines
        if (Math.random() > 0.5) {
          lines.push({
            start: [x, y, z],
            end: [x, y, z + 2],
          });
        }
      }
    }
  }

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={gridRef}>
      {lines.map((line, index) => (
        <Line
          key={index}
          points={[line.start, line.end]}
          color="#00F0FF"
          lineWidth={0.5}
          opacity={0.3}
        />
      ))}
    </group>
  );
}

function FloatingParticles() {
  const particles = useRef<THREE.Points>(null);
  const count = 1000;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 50;
  }

  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#00F0FF" transparent opacity={0.6} />
    </points>
  );
}

export const CyberpunkBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 5, 10], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF00FF" />
        <CircuitGrid />
        <FloatingParticles />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};
