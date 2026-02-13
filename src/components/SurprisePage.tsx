"use client";

import { motion } from "framer-motion";

export default function SurprisePage() {
    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'transparent', // Transparent to show the AnimatedBackground beneath
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
        }}>
            {/* Floating Lips */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        opacity: 0,
                        x: (Math.random() - 0.5) * 100,
                        y: (Math.random() - 0.5) * 100
                    }}
                    animate={{
                        opacity: [0, 1, 0],
                        x: (Math.random() - 0.5) * 800,
                        y: (Math.random() - 0.5) * 800,
                        scale: [0.5, 2, 1],
                        rotate: [0, 20, -20, 0]
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: Math.random() * 2
                    }}
                    style={{ position: 'absolute', fontSize: 'clamp(2rem, 8vw, 5rem)' }}
                >
                    🫦
                </motion.div>
            ))}

            <motion.h1
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: 1
                }}
                transition={{
                    scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5 }
                }}
                style={{
                    fontFamily: "var(--font-pixel)",
                    fontSize: 'clamp(3.5rem, 18vw, 10rem)',
                    color: "#ff4d6d",
                    textShadow: "0 0 30px rgba(255, 77, 109, 0.4), 4px 4px 0px #fff",
                    zIndex: 101,
                    margin: 0,
                    textAlign: 'center'
                }}
            >
                MWAAHHH
            </motion.h1>
        </div>
    );
}
