'use client';
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.cjs';

function Particles(props: any) {
    const ref = useRef<any>(null);
    // Generate 5000 random points in a sphere of radius 15
    const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 15 }), []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#1e293b"
                    size={0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.6}
                />
            </Points>
        </group>
    );
}

export default function ParticleBackground() {
    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 1, // Behind content (which should be 2+)
            pointerEvents: 'none',
            opacity: 0.8
        }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <Particles />
            </Canvas>
        </div>
    );
}
