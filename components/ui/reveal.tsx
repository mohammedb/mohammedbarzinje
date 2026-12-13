"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

// Only queue items that begin below the fold. Server HTML and no-JS visits stay readable.
export function Reveal({ children, delay = 0, className }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) return;
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.dataset.reveal = "ready";
        const done = () => {
            el.dataset.reveal = "in";
            observer.disconnect();
        };
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) done();
        }, { rootMargin: "0px 0px 6% 0px" });
        observer.observe(el);
        el.addEventListener("focusin", done, { once: true });
        return () => {
            observer.disconnect();
            el.removeEventListener("focusin", done);
            delete el.dataset.reveal;
        };
    }, []);

    return (
        <div ref={ref} className={cn("reveal", className)} style={{ "--wait": `${delay}s` } as CSSProperties}>
            {children}
        </div>
    );
}
