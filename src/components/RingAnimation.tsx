
"use client";

import { motion } from "framer-motion";

export default function RingAnimation() {
    return (
        <motion.div
            className="ring"
            initial={{ y: -300, scale: 0 }}
            animate={{ y: 0, scale: 1.2 }}
            transition={{ type: "spring", stiffness: 100 }}
        >
            💍
        </motion.div>
    );
}
