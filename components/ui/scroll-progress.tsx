"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const reduce = useReducedMotion();
    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-[72] h-[2px] origin-left bg-accent"
            style={{ scaleX: reduce ? 0 : scrollYProgress }}
        />
    );
}
