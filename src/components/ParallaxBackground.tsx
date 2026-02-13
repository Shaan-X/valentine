"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function ParallaxBackground() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 50, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 50, damping: 20 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const targetX = clientX - window.innerWidth / 2;
            const targetY = clientY - window.innerHeight / 2;
            x.set(targetX);
            y.set(targetY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [x, y]);

    // Parallax movement based on mouse position
    const moveX1 = useTransform(mouseXSpring, [-500, 500], [50, -50]);
    const moveY1 = useTransform(mouseYSpring, [-500, 500], [50, -50]);

    const moveX2 = useTransform(mouseXSpring, [-500, 500], [-30, 30]);
    const moveY2 = useTransform(mouseYSpring, [-500, 500], [-30, 30]);

    const moveX3 = useTransform(mouseXSpring, [-500, 500], [40, -40]);
    const moveY3 = useTransform(mouseYSpring, [-500, 500], [-20, 20]);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20">
            {/* Base Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#ffecd2] via-[#fcb69f] to-[#ff9a9e] animate-gradient-xy opacity-80" />

            {/* Interactive Shapes */}
            <motion.div
                style={{ x: moveX1, y: moveY1 }}
                className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-r from-red-200 to-pink-200 blur-[100px] opacity-40 mix-blend-multiply"
            />

            <motion.div
                style={{ x: moveX2, y: moveY2 }}
                className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-r from-purple-200 to-blue-200 blur-[80px] opacity-40 mix-blend-multiply"
            />

            <motion.div
                style={{ x: moveX3, y: moveY3 }}
                className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 blur-[90px] opacity-30 mix-blend-overlay"
            />
        </div>
    );
}
