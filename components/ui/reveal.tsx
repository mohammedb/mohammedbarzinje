"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { connectFeatureDial } from "@/components/ui/motion/feature-dial";
import { cn } from "@/lib/utils";

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

// Wait for an offscreen observation before playing anything. This also queues
// the display:none gallery card if it returns to the lineup after a role change.
let observer: IntersectionObserver | undefined;
function watch(entries: IntersectionObserverEntry[], source: IntersectionObserver) {
    for (const entry of entries) {
        const el = entry.target as HTMLElement | SVGElement;
        if (!entry.isIntersecting) {
            el.dataset.reveal = "ready";
            continue;
        }
        if (el.dataset.reveal === "ready") el.dataset.reveal = "in";
        source.unobserve(el);
    }
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) return;
        // Track entrances even in reduced motion. CSS keeps them still and
        // an OS preference change can enable the remaining ones in place.
        const unlink = el.classList.contains("stack") ? connectFeatureDial(el) : undefined;
        observer ??= new IntersectionObserver(watch, { rootMargin: "0px 0px 24px" });
        // On phones the last diagram and the tally can be a full swipe below
        // the top of their section. Start each drawing at its own leading edge.
        const targets = [el, ...el.querySelectorAll<SVGElement>(".capability-drawing, .match-record .match-tally")];
        for (const target of targets) observer.observe(target);

        // The contact print sits outside the heading. Wait until more than
        // the thin outer scale has entered before opening the fan.
        const dial = el.closest(".contact")?.querySelector<SVGElement>(".contact-dial");
        const print = dial && new IntersectionObserver(watch, { rootMargin: "0px 0px -48px" });
        if (print) print.observe(dial);

        // Tab navigation should land immediately on a finished, visible target.
        const finish = () => {
            for (const target of targets) {
                observer?.unobserve(target);
                delete target.dataset.reveal;
            }
            print?.disconnect();
            if (dial) delete dial.dataset.reveal;
        };
        el.addEventListener("focusin", finish, { once: true });
        return () => {
            el.removeEventListener("focusin", finish);
            finish();
            unlink?.();
        };
    }, []);

    return (
        <div ref={ref} className={cn("reveal", className)} style={{ "--wait": `${delay}s` } as CSSProperties}>
            {children}
        </div>
    );
}
