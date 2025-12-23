'use client';
import { Canvas } from '@react-three/fiber';
import { Sparkles, Float } from '@react-three/drei';

export default function HeroParticles() {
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
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                {/* Subtle floating sparkles */}
                <Float speed={0.5} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Sparkles
                        count={300}
                        scale={[30, 20, 10]} // Increased scale to cover full width/height
                        size={4}
                        speed={0.4}
                        opacity={0.6}
                        color="#ffffff"
                        noise={0.1}
                    />
                </Float>

                {/* Larger accent sparkles */}
                <Float speed={0.2} rotationIntensity={0.2} floatIntensity={0.2}>
                    <Sparkles
                        count={50}
                        scale={[30, 20, 10]} // Increased scale here too
                        size={10}
                        speed={0.2}
                        opacity={0.4}
                        color="#FFE66D" // Gold accent
                    />
                </Float>
            </Canvas>
        </div>
    );
}
