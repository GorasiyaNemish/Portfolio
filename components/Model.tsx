'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import { RefObject, useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Model({
    containerRef,
    turn,
}: {
    containerRef: RefObject<HTMLDivElement | null>;
    turn: number;
}) {
    const group = useRef<THREE.Group>(null);
    const { scene } = useGLTF('/model/cute_cyber_robot_character.glb');
    const { invalidate } = useThree();
    const target = useRef({ x: 0.06, y: -0.15 });
    const reduced = useRef(false);
    const baseRotation = useRef(0);

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => {
            reduced.current = media.matches;
            invalidate();
        };
        updatePreference();
        media.addEventListener('change', updatePreference);
        const element = containerRef.current;
        const move = (event: PointerEvent) => {
            if (reduced.current || event.pointerType !== 'mouse') return;
            const rect = element!.getBoundingClientRect();
            target.current = {
                x:
                    ((event.clientY - rect.top - rect.height / 2) /
                        rect.height) *
                    0.35,
                y:
                    baseRotation.current +
                    ((event.clientX - rect.left - rect.width / 2) /
                        rect.width) *
                        0.8,
            };
            invalidate();
        };
        const reset = () => {
            target.current = { x: 0.06, y: baseRotation.current - 0.15 };
            invalidate();
        };
        element?.addEventListener('pointermove', move);
        element?.addEventListener('pointerleave', reset);
        return () => {
            media.removeEventListener('change', updatePreference);
            element?.removeEventListener('pointermove', move);
            element?.removeEventListener('pointerleave', reset);
        };
    }, [containerRef, invalidate]);

    useEffect(() => {
        baseRotation.current = turn * Math.PI * (reduced.current ? 0.5 : 2);
        target.current.y = baseRotation.current - 0.15;
        invalidate();
    }, [turn, invalidate]);

    useFrame((_, delta) => {
        if (!group.current) return;
        const current = group.current.rotation;
        const amount = reduced.current
            ? 1
            : 1 - Math.exp(-5 * Math.min(delta, 0.05));
        current.x = THREE.MathUtils.lerp(current.x, target.current.x, amount);
        current.y = THREE.MathUtils.lerp(current.y, target.current.y, amount);
        if (
            Math.abs(current.y - target.current.y) +
                Math.abs(current.x - target.current.x) >
            0.001
        )
            invalidate();
    });

    return (
        <Center>
            <primitive ref={group} object={scene} scale={1.5} />
        </Center>
    );
}
