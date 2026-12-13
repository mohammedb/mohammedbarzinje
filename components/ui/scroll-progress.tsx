"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const reduce = useReducedMotion();
    return (
        <motion.div
            aria-hidden="true"
            className="scroll-progress"
            style={{ scaleX: reduce ? 0 : scrollYProgress }}
        />
    );
}
