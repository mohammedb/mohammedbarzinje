"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

// Wait for an offscreen observation before playing anything. This also queues
// the display:none gallery card if it returns to the lineup after a role change.
let observer: IntersectionObserver | undefined;
function watch(entries: IntersectionObserverEntry[]) {
    for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
            el.dataset.reveal = "ready";
            continue;
        }
        if (el.dataset.reveal === "ready") el.dataset.reveal = "in";
        observer?.unobserve(el);
    }
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        observer ??= new IntersectionObserver(watch, { rootMargin: "0px 0px 24px" });
        // Tab navigation should land immediately on a finished, visible target.
        const finish = () => {
            observer?.unobserve(el);
            delete el.dataset.reveal;
        };
        observer.observe(el);
        el.addEventListener("focusin", finish, { once: true });
        return () => {
            el.removeEventListener("focusin", finish);
            finish();
        };
    }, []);

    return (
        <div ref={ref} className={cn("reveal", className)} style={{ "--wait": `${delay}s` } as CSSProperties}>
            {children}
        </div>
    );
}
