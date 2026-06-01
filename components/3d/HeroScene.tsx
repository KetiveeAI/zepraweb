"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Starfield() {
  const ref = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        const r = Math.random() * 3 + 2; // Spread outwards
        
        pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 30;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#a855f7" 
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function GlowingEarth() {
  const wireframeRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += delta * 0.05;
      wireframeRef.current.rotation.x += delta * 0.02;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group position={[0, -1, -2]}>
      {/* Outer Wireframe Sphere */}
      <Sphere ref={wireframeRef} args={[2.5, 32, 32]}>
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.3}
        />
      </Sphere>
      
      {/* Inner Glowing Core */}
      <Sphere ref={coreRef} args={[2.45, 64, 64]}>
        <meshStandardMaterial 
          color="#0c0c1d" 
          emissive="#1e1b4b"
          emissiveIntensity={1.5}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      
      {/* Dynamic Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#a855f7" />
      <pointLight position={[-5, -5, -2]} intensity={5} color="#3b82f6" distance={20} />
      <pointLight position={[0, 2, 2]} intensity={2} color="#ffffff" distance={10} />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 opacity-80 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <fog attach="fog" args={['#09090b', 3, 10]} />
        <Starfield />
        <GlowingEarth />
      </Canvas>
      {/* Smooth blending gradients */}
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#09090b] to-transparent" />
      <div className="absolute inset-x-0 top-0 h-[20%] bg-gradient-to-b from-[#09090b] to-transparent" />
      <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[#09090b] to-transparent" />
      <div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-[#09090b] to-transparent" />
    </div>
  );
}
