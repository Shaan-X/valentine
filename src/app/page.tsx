
"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import IntroScene from "@/components/IntroScene";
import ProposalScene from "@/components/ProposalScene";

const AnimatedBackground = dynamic(() => import("@/components/AnimatedBackground"), { ssr: false });

export default function Home() {
    const [opened, setOpened] = useState(false);

    return (
        <main className="scene-container">
            <div className="animated-bg" />
            <AnimatedBackground />

            <AnimatePresence mode="wait">
                {!opened ? (
                    <IntroScene key="intro" onOpen={() => setOpened(true)} />
                ) : (
                    <ProposalScene key="proposal" />
                )}
            </AnimatePresence>
        </main>
    );
}
