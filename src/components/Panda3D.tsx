"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function PandaModel() {
    const headRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (headRef.current) {
            // Gentle head bobbing
            headRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
            // Gentle head rotation
            headRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
        }
    });

    return (
        <group ref={headRef}>
            {/* Head */}
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial color="white" roughness={0.5} />
            </mesh>

            {/* Ears */}
            <mesh position={[-0.8, 0.9, 0]}>
                <sphereGeometry args={[0.35, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>
            <mesh position={[0.8, 0.9, 0]}>
                <sphereGeometry args={[0.35, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>

            {/* Eyes (Black patches) */}
            <mesh position={[-0.35, 0.1, 0.8]} rotation={[0.2, 0.4, -0.2]} scale={[1, 1.2, 0.5]}>
                <sphereGeometry args={[0.25, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>
            <mesh position={[0.35, 0.1, 0.8]} rotation={[0.2, -0.4, 0.2]} scale={[1, 1.2, 0.5]}>
                <sphereGeometry args={[0.25, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>

            {/* Eye Pupils (White dots) */}
            <mesh position={[-0.35, 0.15, 1.05]}>
                <sphereGeometry args={[0.08, 32, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>
            <mesh position={[0.35, 0.15, 1.05]}>
                <sphereGeometry args={[0.08, 32, 32]} />
                <meshStandardMaterial color="white" />
            </mesh>

            {/* Nose */}
            <mesh position={[0, -0.1, 1]} scale={[1.2, 0.8, 0.8]}>
                <sphereGeometry args={[0.12, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>

            {/* Blush (Optional cute detail) */}
            <mesh position={[-0.6, -0.2, 0.7]} scale={[1, 0.6, 1]}>
                <sphereGeometry args={[0.15, 32, 32]} />
                <meshStandardMaterial color="#ffb7b2" transparent opacity={0.6} />
            </mesh>
            <mesh position={[0.6, -0.2, 0.7]} scale={[1, 0.6, 1]}>
                <sphereGeometry args={[0.15, 32, 32]} />
                <meshStandardMaterial color="#ffb7b2" transparent opacity={0.6} />
            </mesh>
        </group>
    );
}

export default function Panda3D() {
    return (
        <div className="w-full h-full">
            <Canvas camera={{ position: [0, 0, 4], fov: 40 }}>
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <PandaModel />
                </Float>
                <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.5} />
            </Canvas>
        </div>
    );
}
