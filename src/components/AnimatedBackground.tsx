"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef, useMemo } from "react";

/* ─── Heart shape (extruded) ─── */
function FloatingHeart({ startPos, speed, scale, rotSpeed, color }: {
    startPos: [number, number, number];
    speed: number;
    scale: number;
    rotSpeed: number;
    color: string;
}) {
    const ref = useRef<THREE.Mesh>(null);

    const shape = useMemo(() => {
        const s = new THREE.Shape();
        const x = 0, y = 0;
        s.moveTo(x + 5, y + 5);
        s.bezierCurveTo(x + 5, y + 5, x + 4, y, x, y);
        s.bezierCurveTo(x - 6, y, x - 6, y + 7, x - 6, y + 7);
        s.bezierCurveTo(x - 6, y + 11, x - 2, y + 15.4, x + 5, y + 19);
        s.bezierCurveTo(x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7);
        s.bezierCurveTo(x + 16, y + 7, x + 16, y, x + 10, y);
        s.bezierCurveTo(x + 7, y, x + 5, y + 5, x + 5, y + 5);
        return s;
    }, []);

    useFrame((_, delta) => {
        if (!ref.current) return;
        ref.current.position.y += speed * delta;
        ref.current.rotation.z += rotSpeed * delta;
        ref.current.rotation.y += rotSpeed * 0.5 * delta;
        // Reset when off-screen top (Higher limit)
        if (ref.current.position.y > 15) {
            ref.current.position.y = -15;
            ref.current.position.x = (Math.random() - 0.5) * 40;
        }
    });

    return (
        <mesh ref={ref} position={startPos} rotation={[0, 0, Math.PI]} scale={scale * 0.04}>
            <extrudeGeometry args={[shape, { depth: 2, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.5, bevelThickness: 0.5 }]} />
            <meshStandardMaterial color={color} roughness={0.35} metalness={0.1} transparent opacity={0.8} />
        </mesh>
    );
}

/* ─── Teddy / Panda head + body (spheres) ─── */
function FloatingTeddy({ startPos, speed, scale, rotSpeed }: {
    startPos: [number, number, number];
    speed: number;
    scale: number;
    rotSpeed: number;
}) {
    const groupRef = useRef<THREE.Group>(null);
    const leftArmRef = useRef<THREE.Mesh>(null);
    const rightArmRef = useRef<THREE.Mesh>(null);
    const leftLegRef = useRef<THREE.Mesh>(null);
    const rightLegRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (!groupRef.current) return;
        const time = state.clock.elapsedTime;

        // Float Upwards
        groupRef.current.position.y += speed * delta;
        groupRef.current.rotation.y += rotSpeed * delta;

        // "Running" Animation: Wiggle limbs
        if (leftArmRef.current) leftArmRef.current.rotation.z = Math.sin(time * 10) * 0.5 + 0.5;
        if (rightArmRef.current) rightArmRef.current.rotation.z = -Math.sin(time * 10) * 0.5 - 0.5;
        if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(time * 10) * 0.4;
        if (rightLegRef.current) rightLegRef.current.rotation.x = -Math.sin(time * 10) * 0.4;

        // Reset when off-screen top
        if (groupRef.current.position.y > 15) {
            groupRef.current.position.y = -15;
            groupRef.current.position.x = (Math.random() - 0.5) * 40;
        }
    });

    return (
        <group ref={groupRef} position={startPos} scale={scale}>
            {/* Body */}
            <mesh position={[0, -0.4, 0]}>
                <sphereGeometry args={[0.4, 16, 16]} />
                <meshStandardMaterial color="white" roughness={0.4} transparent opacity={0.7} />
            </mesh>

            {/* Head */}
            <mesh position={[0, 0.1, 0]}>
                <sphereGeometry args={[0.45, 24, 24]} />
                <meshStandardMaterial color="white" roughness={0.4} transparent opacity={0.7} />
            </mesh>

            {/* Ears */}
            <mesh position={[-0.35, 0.45, 0]}>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshStandardMaterial color="#222" roughness={0.5} transparent opacity={0.7} />
            </mesh>
            <mesh position={[0.35, 0.45, 0]}>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshStandardMaterial color="#222" roughness={0.5} transparent opacity={0.7} />
            </mesh>

            {/* Arms */}
            <mesh ref={leftArmRef} position={[-0.4, -0.3, 0]} rotation={[0, 0, 0.5]}>
                <capsuleGeometry args={[0.12, 0.3, 4, 8]} />
                <meshStandardMaterial color="#222" transparent opacity={0.7} />
            </mesh>
            <mesh ref={rightArmRef} position={[0.4, -0.3, 0]} rotation={[0, 0, -0.5]}>
                <capsuleGeometry args={[0.12, 0.3, 4, 8]} />
                <meshStandardMaterial color="#222" transparent opacity={0.7} />
            </mesh>

            {/* Legs */}
            <mesh ref={leftLegRef} position={[-0.2, -0.7, 0]}>
                <capsuleGeometry args={[0.12, 0.25, 4, 8]} />
                <meshStandardMaterial color="#222" transparent opacity={0.7} />
            </mesh>
            <mesh ref={rightLegRef} position={[0.2, -0.7, 0]}>
                <capsuleGeometry args={[0.12, 0.25, 4, 8]} />
                <meshStandardMaterial color="#222" transparent opacity={0.7} />
            </mesh>

            {/* Eyes */}
            <mesh position={[-0.15, 0.1, 0.38]}>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial color="#222" />
            </mesh>
            <mesh position={[0.15, 0.1, 0.38]}>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* Nose */}
            <mesh position={[0, -0.02, 0.45]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* Blush */}
            <mesh position={[-0.25, -0.05, 0.35]}>
                <sphereGeometry args={[0.07, 12, 12]} />
                <meshStandardMaterial color="#ffb7b2" transparent opacity={0.4} />
            </mesh>
            <mesh position={[0.25, -0.05, 0.35]}>
                <sphereGeometry args={[0.07, 12, 12]} />
                <meshStandardMaterial color="#ffb7b2" transparent opacity={0.4} />
            </mesh>
        </group>
    );
}

/* ─── Generate particles across the whole screen width and vertical range ─── */
function Particles() {
    const heartColors = ["#ff4d6d", "#ff758f", "#ff8fa3", "#c9184a", "#ff0a54"];

    const items = useMemo(() => {
        const arr: Array<{
            type: "heart" | "teddy";
            pos: [number, number, number];
            speed: number;
            scale: number;
            rotSpeed: number;
            color: string;
        }> = [];

        // 100 hearts - widespread, but starting below the screen for "popping" effect
        for (let i = 0; i < 100; i++) {
            arr.push({
                type: "heart",
                pos: [
                    (Math.random() - 0.5) * 45, // Wide spread
                    -15 - (Math.random() * 40), // Start BELOW visible screen (range -15 to -55)
                    (Math.random() - 0.5) * 10 - 2, // Varied depth
                ],
                speed: 0.8 + Math.random() * 1.8,
                scale: 0.4 + Math.random() * 0.8,
                rotSpeed: (Math.random() - 0.5) * 2,
                color: heartColors[Math.floor(Math.random() * heartColors.length)],
            });
        }

        // 40 teddies - widespread, but starting below the screen
        for (let i = 0; i < 40; i++) {
            arr.push({
                type: "teddy",
                pos: [
                    (Math.random() - 0.5) * 45,
                    -15 - (Math.random() * 40), // Start BELOW visible screen
                    (Math.random() - 0.5) * 10 - 2,
                ],
                speed: 0.6 + Math.random() * 1.2,
                scale: 0.5 + Math.random() * 0.9,
                rotSpeed: (Math.random() - 0.5) * 1,
                color: "",
            });
        }

        return arr;
    }, []);

    return (
        <>
            {items.map((item, i) =>
                item.type === "heart" ? (
                    <FloatingHeart
                        key={`h-${i}`}
                        startPos={item.pos}
                        speed={item.speed}
                        scale={item.scale}
                        rotSpeed={item.rotSpeed}
                        color={item.color}
                    />
                ) : (
                    <FloatingTeddy
                        key={`t-${i}`}
                        startPos={item.pos}
                        speed={item.speed}
                        scale={item.scale}
                        rotSpeed={item.rotSpeed}
                    />
                )
            )}
        </>
    );
}

/* ─── Main Component ─── */
export default function AnimatedBackground() {
    return (
        <div className="fixed inset-0 z-[-5] pointer-events-none overflow-hidden">
            <Canvas
                camera={{ position: [0, 0, 15], fov: 60 }}
                gl={{ alpha: true, antialias: true }}
                style={{ background: "transparent", width: '100vw', height: '100vh' }}
            >
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffe0e6" />
                <pointLight position={[-10, -10, 5]} intensity={0.6} color="#ffc0cb" />
                <Particles />
            </Canvas>
        </div>
    );
}
