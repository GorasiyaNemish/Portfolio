'use client';

import { Canvas } from '@react-three/fiber';
import { Bounds } from '@react-three/drei';
import { Component, ReactNode, Suspense, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import Model from './Model';

class ModelBoundary extends Component<
    { children: ReactNode },
    { failed: boolean }
> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    render() {
        return this.state.failed ? (
            <div className="model-placeholder" aria-hidden="true">
                <span>n.</span>
            </div>
        ) : (
            this.props.children
        );
    }
}

export default function HeroModel() {
    const container = useRef<HTMLDivElement>(null);
    const [turn, setTurn] = useState(0);
    return (
        <div className="hero-model" ref={container}>
            <ModelBoundary>
                <div className="model-canvas" aria-hidden="true">
                    <Canvas
                        camera={{ position: [0, 0, 4], fov: 42 }}
                        dpr={[1, 1.5]}
                        frameloop="demand"
                        gl={{ antialias: true, alpha: true }}
                    >
                        <ambientLight intensity={1.8} />
                        <directionalLight position={[3, 5, 4]} intensity={3} />
                        <directionalLight
                            position={[-3, 2, -1]}
                            intensity={2}
                            color="#9bb8ff"
                        />
                        <Suspense fallback={null}>
                            <Bounds fit clip observe margin={1.22}>
                                <Model containerRef={container} turn={turn} />
                            </Bounds>
                        </Suspense>
                    </Canvas>
                </div>
            </ModelBoundary>
            <button
                className="model-control"
                type="button"
                onClick={() => setTurn((value) => value + 1)}
                aria-label="Rotate the 3D character"
            >
                <RotateCw size={14} aria-hidden="true" />
                <span>Give it a spin</span>
            </button>
        </div>
    );
}
