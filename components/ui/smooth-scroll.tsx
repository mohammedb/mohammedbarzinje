"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useIsMobile } from "@/lib/hooks/use-is-mobile";

export function SmoothScroll() {
    const native = useIsMobile();

    useEffect(() => {
        if (native) return;

        let frame = 0;
        const lenis = new Lenis({ lerp: 0.16, allowNestedScroll: true });

        // Lenis' built-in handler also follows hashes on *other* routes.
        // Only enhance local anchors. Leave focus and history to the browser.
        function followAnchor(event: MouseEvent) {
            if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            if (!(event.target instanceof Element)) return;
            const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]:not([target], [download])');
            if (!link?.hash) return;
            const target = document.getElementById(link.hash.slice(1));
            if (!target) return;
            const header = document.querySelector<HTMLElement>(".site-header");
            // A native jump can precede its scroll event. Start at the real
            // position and honor the same section margins as native anchors.
            if (Math.abs(lenis.animatedScroll - lenis.actualScroll) > 1) lenis.resize();
            const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
            lenis.scrollTo(target, {
                offset: -(header?.offsetHeight ?? 0) - margin,
                duration: 0.8,
                easing: (t) => t * t * (3 - 2 * t),
                onStart: wake,
            });
        }

        function advance(time: number) {
            lenis.raf(time);
            frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(advance) : 0;
        }

        // Resume from this frame, never integrating the time spent idle.
        function wake() {
            if (frame) return;
            lenis.time = Number(document.timeline.currentTime);
            frame = requestAnimationFrame(advance);
        }

        // A tab stop or pressed control takes precedence over remaining wheel inertia.
        function interrupt() {
            if (lenis.isScrolling !== "smooth") return;
            lenis.stop();
            lenis.start();
        }

        lenis.on("virtual-scroll", wake);
        window.addEventListener("click", followAnchor);
        window.addEventListener("pointerdown", interrupt, { passive: true });
        window.addEventListener("keydown", interrupt);
        return () => {
            window.removeEventListener("click", followAnchor);
            window.removeEventListener("pointerdown", interrupt);
            window.removeEventListener("keydown", interrupt);
            cancelAnimationFrame(frame);
            lenis.destroy();
        };
    }, [native]);

    return null;
}
