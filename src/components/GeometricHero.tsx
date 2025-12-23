'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function FloatingShape({ color, position, scale, speed, type = 'box' }: any) {
    const mesh = useRef<any>(null);

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x += delta * speed;
            mesh.current.rotation.y += delta * speed;
        }
    });

    // Provide diverse geometries
    const geometry = type === 'box' ? <boxGeometry /> :
        type === 'sphere' ? <sphereGeometry args={[1, 16, 16]} /> :
            <icosahedronGeometry args={[1, 0]} />;

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={mesh} position={position} scale={scale}>
                {geometry}
                <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
            </mesh>
        </Float>
    );
}

export default function GeometricHero() {
    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1,
            overflow: 'hidden'
        }}>
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#FF6B35" />

                {/* Main Orange Shapes */}
                <FloatingShape color="#FF6B35" position={[-4, 2, 0]} scale={[1.2, 1.2, 1.2]} speed={0.4} type="icosahedron" />
                <FloatingShape color="#FF6B35" position={[5, -2, -2]} scale={[1, 1, 1]} speed={0.3} type="box" />

                {/* Main Blue Shapes */}
                <FloatingShape color="#004E89" position={[4, 3, -1]} scale={[1.4, 1.4, 1.4]} speed={0.2} type="icosahedron" />
                <FloatingShape color="#004E89" position={[-5, -3, 0]} scale={[1.1, 1.1, 1.1]} speed={0.3} type="box" />

                {/* Small Decorative Elements */}
                <FloatingShape color="#FFE66D" position={[0, 4, -4]} scale={[0.5, 0.5, 0.5]} speed={0.6} type="sphere" />
                <FloatingShape color="#FFE66D" position={[0, -4, -4]} scale={[0.4, 0.4, 0.4]} speed={0.5} type="sphere" />

                {/* Depth Elements */}
                <FloatingShape color="#1A1A2E" position={[-2, 0, -4]} scale={[0.8, 0.8, 0.8]} speed={0.1} type="icosahedron" />
                <FloatingShape color="#ffffff" position={[2, 1, -5]} scale={[0.3, 0.3, 0.3]} speed={0.2} type="box" />
            </Canvas>
        </div>
    )
}
