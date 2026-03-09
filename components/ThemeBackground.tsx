'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../app/contexts/ThemeContext';
import { usePathname } from 'next/navigation';

export default function ThemeBackground() {
    const { isGlass, customConfig } = useTheme();
    const pathname = usePathname();

    // Only apply the animated background and glass styling on community/profile/settings
    const isAppPage = pathname.startsWith('/community') || pathname.startsWith('/settings') || pathname.startsWith('/profile');

    if (!isGlass || !isAppPage || customConfig.enableAnimatedBg === false) return null;

    return (
        <div className="fixed inset-0 -z-10 pointer-events-none fade-in-bg overflow-hidden">
            {/* 3D Liquid Blobs */}
            <Canvas
                camera={{ position: [0, 0, 8], fov: 45 }}
                style={{ background: 'transparent' }}
                gl={{ alpha: true, antialias: true }}
            >
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#818cf8" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#c084fc" />
                <LiquidBlobs />
            </Canvas>
        </div>
    );
}

function LiquidBlobs() {
    const groupRef = useRef<THREE.Group>(null);

    // Create blobs with random properties
    const blobs = useMemo(() => {
        return Array.from({ length: 6 }).map((_, i) => ({
            position: [
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 6,
                (Math.random() - 0.5) * 2
            ] as [number, number, number],
            scale: 0.8 + Math.random() * 1.2,
            speed: 0.2 + Math.random() * 0.5,
            color: [
                '#818cf8', // Indigo
                '#c084fc', // Purple
                '#f472b6', // Pink
                '#38bdf8', // Sky
                '#818cf8',
                '#e879f9'
            ][i % 6]
        }));
    }, []);

    useFrame((state) => {
        if (!groupRef.current) return;
        const time = state.clock.getElapsedTime();

        groupRef.current.children.forEach((child, i) => {
            const blob = blobs[i];
            // Organic movement using sin/cos
            child.position.x = blob.position[0] + Math.sin(time * blob.speed + i) * 1.5;
            child.position.y = blob.position[1] + Math.cos(time * blob.speed * 0.8 + i) * 1.5;
            child.rotation.x = time * 0.1;
            child.rotation.y = time * 0.15;

            // Pulse scale
            const scale = blob.scale + Math.sin(time * 0.5 + i) * 0.2;
            child.scale.set(scale, scale, scale);
        });

        // Rotate entire group slowly
        groupRef.current.rotation.z = time * 0.05;
    });

    return (
        <group ref={groupRef}>
            {blobs.map((blob, i) => (
                <mesh key={i} position={blob.position}>
                    <sphereGeometry args={[1, 32, 32]} />
                    <meshPhysicalMaterial
                        color={blob.color}
                        roughness={0.2}
                        metalness={0.1}
                        transmission={0.6} // Glass-like
                        thickness={1.5}
                        transparent
                        opacity={0.6}
                    />
                </mesh>
            ))}
        </group>
    );
}
