"use client";

import { useEffect, useRef } from "react";

export function ScrollProgress() {
    const line = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = line.current;
        if (!bar || CSS.supports("animation-timeline: scroll(root block)")) return;

        // Older engines need to remeasure when a disclosure or role changes
        // the document length, even if the reader hasn't scrolled.
        const update = () => {
            const root = document.documentElement;
            const range = root.scrollHeight - root.clientHeight;
            const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
            bar.style.transform = `scaleX(${progress})`;
        };
        const observer = new ResizeObserver(update);
        observer.observe(document.body);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        update();
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return <div ref={line} aria-hidden="true" className="scroll-progress" />;
}
