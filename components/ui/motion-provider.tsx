"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
        // Re-enabling motion rematches the CSS for every entrance on the page.
        // Keep what the reader already sees at rest. Leave scroll timelines
        // and the next real interaction alone.
        function resume() {
            if (reduce.matches) return;
            for (const motion of document.getAnimations()) {
                if (motion.timeline !== document.timeline || motion.effect?.getTiming().iterations === Infinity) continue;
                if (motion instanceof CSSAnimation || motion instanceof CSSTransition) motion.finish();
            }
        }
        reduce.addEventListener("change", resume);
        return () => reduce.removeEventListener("change", resume);
    }, []);

    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
