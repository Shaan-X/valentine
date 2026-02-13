"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Center } from "@react-three/drei";
import * as THREE from "three";
import { useMemo, useRef } from "react";

function Heart() {
    const meshRef = useRef<THREE.Mesh>(null);

    const shape = useMemo(() => {
        const x = 0, y = 0;
        const heartShape = new THREE.Shape();
        heartShape.moveTo(x + 25, y + 25);
        heartShape.bezierCurveTo(x + 25, y + 25, x + 20, y, x, y);
        heartShape.bezierCurveTo(x - 30, y, x - 30, y + 35, x - 30, y + 35);
        heartShape.bezierCurveTo(x - 30, y + 55, x - 10, y + 77, x + 25, y + 95);
        heartShape.bezierCurveTo(x + 60, y + 77, x + 80, y + 55, x + 80, y + 35);
        heartShape.bezierCurveTo(x + 80, y + 35, x + 80, y, x + 50, y);
        heartShape.bezierCurveTo(x + 35, y, x + 25, y + 25, x + 25, y + 25);
        return heartShape;
    }, []);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01;
        }
    });

    return (
        <mesh ref={meshRef} rotation={[0, 0, Math.PI]} scale={0.1}>
            <extrudeGeometry args={[shape, { depth: 5, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 1, bevelThickness: 1 }]} />
            <meshStandardMaterial color="#ff4d8d" roughness={0.3} metalness={0.1} emissive="#ff4d8d" emissiveIntensity={0.2} />
        </mesh>
    );
}

export default function Heart3D() {
    return (
        <div className="w-full h-full">
            <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
                <ambientLight intensity={1} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Float speed={3} rotationIntensity={1} floatIntensity={1}>
                    <Center>
                        <Heart />
                    </Center>
                </Float>
            </Canvas>
        </div>
    )
}
