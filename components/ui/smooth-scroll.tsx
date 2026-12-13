"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useIsMobile } from "@/lib/hooks/use-is-mobile";

export function SmoothScroll() {
    const native = useIsMobile();

    useEffect(() => {
        if (native) return;
        const header = document.querySelector<HTMLElement>(".site-header");
        const lenis = new Lenis({
            duration: 0.93,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            autoRaf: true,
            anchors: { get offset() { return -(header?.offsetHeight ?? 0); } },
            allowNestedScroll: true,
        });
        return () => lenis.destroy();
    }, [native]);

    return null;
}
