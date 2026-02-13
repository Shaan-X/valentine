"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Panda3D from "@/components/Panda3D";

export default function IntroScene({ onOpen }: { onOpen: () => void }) {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3, delayChildren: 0.2 },
        },
        exit: {
            opacity: 0,
            scale: 0.9,
            transition: { duration: 0.5 },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 },
        },
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onOpen}
            style={{
                position: 'fixed',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 50,
                gap: 'clamp(1.5rem, 6vh, 2.5rem)',
                cursor: 'pointer',
                width: '100vw',
                height: '100vh',
                padding: '1rem'
            }}
        >
            {/* 1. Envelope (Top) */}
            <motion.div
                variants={itemVariants}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
                <div style={{ position: 'relative', width: 'clamp(100px, 25vw, 140px)', height: 'clamp(100px, 25vw, 140px)' }}>
                    <Image
                        src="/envelope.png"
                        alt="Envelope"
                        fill
                        style={{ objectFit: 'contain', filter: 'drop-shadow(0 25px 25px rgb(0 0 0 / 0.15))' }}
                        priority
                    />
                </div>
            </motion.div>

            {/* 2. Panda (Middle) */}
            <motion.div
                variants={itemVariants}
                style={{
                    width: 'clamp(150px, 30vw, 250px)',
                    height: 'clamp(150px, 30vw, 250px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none'
                }}
            >
                <Panda3D />
            </motion.div>

            {/* 3. Texts (Bottom) */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '100%' }}>
                <motion.h1
                    variants={itemVariants}
                    style={{
                        fontFamily: "var(--font-pixel)",
                        color: "#c9184a",
                        textShadow: "2px 2px 0px #fff, -1px -1px 0px #fff, 1px -1px 0px #fff, -1px 1px 0px #fff",
                        fontSize: 'clamp(1.5rem, 5vw, 3rem)',
                        textAlign: 'center',
                        margin: 0,
                        padding: '0 1.5rem'
                    }}
                >
                    For You, Utsha 💖
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    style={{
                        fontFamily: "var(--font-pixel)",
                        color: "#c9184a",
                        textShadow: "1px 1px 0px #fff, -1px -1px 0px #fff",
                        fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                        textAlign: 'center',
                        fontWeight: 500,
                        margin: 0,
                        padding: '0 1.5rem'
                    }}
                >
                    ♡ Click to open my letter ♡
                </motion.p>
            </div>
        </motion.div>
    );
}
