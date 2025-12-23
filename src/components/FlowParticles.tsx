'use client';
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function FlowingParticles() {
    const ref = useRef<any>(null);
    const count = 2000; // Number of particles

    // Generate initial positions
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 40;     // x: wide range
            pos[i * 3 + 1] = (Math.random() - 0.5) * 20;   // y: height
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;   // z: depth
        }
        return pos;
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            const positions = ref.current.geometry.attributes.position.array;
            // Move each particle to the left
            for (let i = 0; i < count; i++) {
                positions[i * 3] -= delta * 3; // Move left speed

                // Reset to right side if it goes off screen left
                if (positions[i * 3] < -20) {
                    positions[i * 3] = 20;
                }
            }
            ref.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#ffffff"
                size={0.08}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.3}
            />
        </Points>
    );
}

export default function FlowParticles() {
    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 1,
            pointerEvents: 'none',
        }}>
            <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                <FlowingParticles />
            </Canvas>
        </div>
    );
}
