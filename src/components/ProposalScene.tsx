"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import Panda3D from "@/components/Panda3D";
import TypingText from "./TypingText";
import FloatingHearts from "./FloatingHearts";
import RingAnimation from "./RingAnimation";
import SurprisePage from "./SurprisePage";
import Image from "next/image";

export default function ProposalScene() {
    const [yesSize, setYesSize] = useState(1);
    const [noPos, setNoPos] = useState({ x: 0, y: 0 });
    const [showRing, setShowRing] = useState(false);
    const [goSurprise, setGoSurprise] = useState(false);
    const [accepted, setAccepted] = useState(false);
    const [showTrialMsg, setShowTrialMsg] = useState(false);
    const [showNoMsg, setShowNoMsg] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const audio = new Audio("/romantic.mp3");
        audio.loop = true;
        audio.play().catch(() => { });
        return () => {
            audio.pause();
            audio.src = "";
        };
    }, []);

    const handleYesClick = () => {
        setShowTrialMsg(true);
        setShowNoMsg(false);
        setYesSize((s) => Math.min(s + 0.1, 1.3));
        confetti({
            particleCount: 50,
            spread: 50,
            origin: { y: 0.7 },
            colors: ["#ff4d6d", "#c9184a"],
        });
    };

    const handleForever = () => {
        setAccepted(true);
        setShowRing(true);
        setShowTrialMsg(false);
        setShowNoMsg(false);
        confetti({
            particleCount: 200,
            spread: 120,
            origin: { y: 0.5 },
            colors: ["#ff6b6b", "#ff8e53", "#ffa502", "#ff4d8d", "#ff69b4"],
        });
        setTimeout(() => setGoSurprise(true), 7000);
    };

    const handleNoClick = () => {
        setShowNoMsg(true);
        setShowTrialMsg(false);
    };

    const moveNo = () => {
        // Constrain jump distance based on screen type to prevent going off-screen
        const distance = isMobile ? 100 : 80;
        const angle = Math.random() * Math.PI * 2;
        setNoPos({
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
        });
    };

    if (goSurprise) return <SurprisePage />;

    return (
        <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
                position: 'fixed',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 50,
                width: '100vw',
                height: '100vh',
                padding: '1rem',
                overflow: 'hidden'
            }}
        >
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isMobile ? '0.5rem' : '1.5rem',
                width: '100%',
                maxWidth: '600px'
            }}>
                <FloatingHearts />
                {showRing && <RingAnimation />}

                {/* 1. Panda (Top - Above the letter) */}
                <motion.div
                    style={{
                        width: isMobile ? 'clamp(80px, 18vw, 130px)' : '150px',
                        height: isMobile ? 'clamp(80px, 18vw, 130px)' : '150px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none'
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: accepted ? 0.8 : 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                >
                    <Panda3D />
                </motion.div>

                {/* 2. Window Frame (Middle) */}
                <div
                    style={{
                        width: isMobile ? "min(98vw, 550px)" : "550px",
                        aspectRatio: "550 / 380",
                        backgroundImage: "url(/window.png)",
                        backgroundSize: "contain",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        position: "relative",
                        paddingTop: isMobile ? "clamp(30px, 8.5%, 55px)" : "60px",
                        paddingBottom: isMobile ? "10px" : "20px",
                        paddingLeft: isMobile ? "clamp(12px, 5%, 35px)" : "40px",
                        paddingRight: isMobile ? "clamp(12px, 5%, 35px)" : "40px",
                        gap: "0",
                    }}
                >
                    {/* Title inside letter */}
                    <motion.h1
                        style={{
                            fontFamily: "var(--font-pixel)",
                            color: "#c9184a",
                            textShadow: "1px 1px 0px #fff",
                            margin: 0,
                            fontSize: isMobile ? 'clamp(0.85rem, 3.5vw, 1.3rem)' : '1.5rem'
                        }}
                        key={accepted ? "yippee" : "ask"}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        {accepted ? "Yippeeee! 💖" : ""}
                    </motion.h1>

                    {accepted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            style={{
                                backgroundColor: "rgba(255, 255, 255, 0.65)",
                                backdropFilter: "blur(4px)",
                                border: "1px solid rgba(255, 255, 255, 0.3)",
                                fontFamily: "var(--font-pixel)",
                                fontSize: isMobile ? 'clamp(0.75rem, 3vw, 0.95rem)' : '1rem',
                                lineHeight: "1.4",
                                color: "#c9184a",
                                padding: '0.75rem 1rem',
                                borderRadius: '0.75rem',
                                marginTop: '0.75rem',
                                maxWidth: '90%',
                                textAlign: 'center',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <TypingText text={"Valentine Date: Dinner at 7pm.\nImma kidnap you and Take you out.\nDress fancy! 💖"} />
                        </motion.div>
                    ) : (
                        <div
                            style={{
                                fontFamily: "var(--font-pixel)",
                                color: "#c9184a",
                                textShadow: "1.5px 1.5px 0px #fff, -1.5px -1.5px 0px #fff, 1.5px -1.5px 0px #fff, -1.5px 1.5px 0px #fff",
                                fontSize: isMobile ? 'clamp(0.7rem, 2.5vw, 1rem)' : '1.05rem',
                                padding: '0 0.25rem',
                                minHeight: isMobile ? 'clamp(60px, 15vh, 100px)' : '120px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '100%',
                                flex: 1
                            }}
                        >
                            {showNoMsg ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{
                                        margin: 0,
                                        color: "#c9184a",
                                        fontWeight: 'bold',
                                        fontSize: isMobile ? 'clamp(0.8rem, 2.8vw, 1.1rem)' : '1.1rem',
                                        lineHeight: '1.2',
                                        whiteSpace: 'pre-line'
                                    }}
                                >
                                    <TypingText text={"DO U HAVE A DEATH WISH!? GO BACK!\nRECALCULATE. ARE U STILL BELIEVING\nUR ASTROLOGERS!? IMMA RE-FIX UR\nBIRTH CHART😤😡"} />
                                </motion.div>
                            ) : showTrialMsg ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{
                                        margin: 0,
                                        color: "#c9184a",
                                        fontWeight: 'bold',
                                        fontSize: isMobile ? 'clamp(0.85rem, 3.2vw, 1.25rem)' : '1.3rem',
                                        lineHeight: '1.2',
                                        whiteSpace: 'pre-line'
                                    }}
                                >
                                    <TypingText text={"Bishh!! So I am still on the trial version??\nI want the full subscription rn!!\nGo back and choose FOREVER 🔥😡"} />
                                </motion.div>
                            ) : (
                                <div style={{
                                    fontSize: isMobile ? 'clamp(1rem, 4vw, 1.6rem)' : '1.7rem',
                                    fontWeight: 'bold',
                                    whiteSpace: 'pre-line',
                                    lineHeight: '1.3'
                                }}>
                                    <TypingText text={"AYY Curly haired shawtyy!! 🫦\n👉👈 Will You Be My Valentine?"} />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Desktop Buttons (Inside the box) */}
                    {!isMobile && !accepted && (
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '1rem',
                            position: 'relative',
                            marginTop: '0.5rem',
                            width: '100%',
                            padding: '0 1rem',
                            paddingBottom: '20px'
                        }}>
                            <ButtonRow
                                handleYesClick={handleYesClick}
                                handleForever={handleForever}
                                handleNoClick={handleNoClick}
                                moveNo={moveNo}
                                noPos={noPos}
                                yesSize={yesSize}
                                isMobile={false}
                            />
                        </div>
                    )}
                </div>

                {/* Mobile Buttons (Outside, UNDER the box) */}
                {isMobile && !accepted && (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 'clamp(0.25rem, 3vw, 1.5rem)',
                        position: 'relative',
                        flexWrap: 'nowrap',
                        width: 'min(98vw, 500px)',
                        marginTop: '-5px',
                        zIndex: 60
                    }}>
                        <ButtonRow
                            handleYesClick={handleYesClick}
                            handleForever={handleForever}
                            handleNoClick={handleNoClick}
                            moveNo={moveNo}
                            noPos={noPos}
                            yesSize={yesSize}
                            isMobile={true}
                        />
                    </div>
                )}

                {/* Final Success Message removed from here */}
            </div>
        </motion.div>
    );
}

// Helper component to keep ProposalScene clean
function ButtonRow({ handleYesClick, handleForever, handleNoClick, moveNo, noPos, yesSize, isMobile }: any) {
    return (
        <>
            {/* YES */}
            <motion.div
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                style={{ cursor: 'pointer' }}
                onClick={handleYesClick}
            >
                <Image
                    src="/yes.png"
                    alt="Yes"
                    width={isMobile ? 85 : 90}
                    height={isMobile ? 42 : 45}
                    style={{ userSelect: 'none', transform: `scale(${yesSize})` }}
                />
            </motion.div>

            {/* FOREVER */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                    fontFamily: "var(--font-pixel)",
                    background: "linear-gradient(135deg, #a855f7, #ec4899)",
                    border: "2px solid rgba(255,255,255,0.3)",
                    color: 'white',
                    padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.25rem',
                    borderRadius: '9999px',
                    fontSize: isMobile ? '0.75rem' : '0.9rem',
                    fontWeight: 'bold',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    cursor: 'pointer'
                }}
                onClick={handleForever}
            >
                FOREVER 💍
            </motion.button>

            {/* NO (dodges mouse) */}
            <div style={{ position: 'relative' }}>
                <motion.div
                    animate={noPos}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onMouseEnter={moveNo}
                    onTouchStart={moveNo}
                    onClick={handleNoClick}
                    style={{ cursor: 'pointer' }}
                >
                    <Image
                        src="/no.png"
                        alt="No"
                        width={isMobile ? 85 : 90}
                        height={isMobile ? 42 : 45}
                        style={{ userSelect: 'none' }}
                    />
                </motion.div>
            </div>
        </>
    );
}
