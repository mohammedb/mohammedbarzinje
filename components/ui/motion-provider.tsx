"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
    // A project scrolling under a parked mouse should show its opening
    // artwork. Let an actual pointer move, focus or tap reveal the detail.
    useEffect(() => {
        const mouse = window.matchMedia("(hover: hover)");
        const root = document.documentElement;
        let x = -1, y = -1;
        function reading() {
            if (mouse.matches) root.toggleAttribute("data-pointer-still", true);
        }
        function point(event: PointerEvent) {
            if (event.pointerType !== "mouse" || (event.clientX === x && event.clientY === y)) return;
            x = event.clientX;
            y = event.clientY;
            root.removeAttribute("data-pointer-still");
        }
        window.addEventListener("scroll", reading, { passive: true });
        window.addEventListener("pointermove", point, { passive: true });
        return () => {
            window.removeEventListener("scroll", reading);
            window.removeEventListener("pointermove", point);
            root.removeAttribute("data-pointer-still");
        };
    }, []);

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
