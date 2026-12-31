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
let details: IntersectionObserver | undefined;

function detailInView(entry: IntersectionObserverEntry) {
    const { target, boundingClientRect: box, intersectionRect: shown, rootBounds } = entry;
    const height = Math.min(box.height, rootBounds?.height ?? box.height);
    // The bottom of Contact cuts the SVG at a different height on every
    // screen. Wait for most of the exposed arc, even on a shallow phone crop.
    const contact = target.closest(".contact");
    if (contact) {
        const arc = Math.min(height, contact.getBoundingClientRect().bottom - box.top);
        return shown.height >= arc * 0.6;
    }
    return shown.height >= height * 0.3;
}

// Only the two adjacent pictures share a cue. Let the divider settle
// before enlarging the dashboard reading. A different role, a stacked
// gallery or reduced motion should never wait on an artificial delay.
async function showDashboard(dashboard: HTMLElement | SVGElement) {
    const book = dashboard.closest(".gallery")?.querySelector<HTMLElement>(".book-study .book-pair");
    if (book?.offsetHeight && Math.abs(book.getBoundingClientRect().top - dashboard.getBoundingClientRect().top) < 2) {
        // The tool count shortens the blue field on tablet. If it crossed
        // the threshold first, cue the book at the same time.
        if (book.dataset.reveal === "ready") {
            details?.unobserve(book);
            book.dataset.reveal = "in";
        }
        const wipe = book.getAnimations().find((motion) =>
            motion instanceof CSSAnimation && motion.animationName === "compare-cover"
        );
        // A reader can grab the divider or switch roles mid-wipe.
        if (wipe) await wipe.finished.catch(() => {});
    }
    if (dashboard.dataset.reveal === "ready") dashboard.dataset.reveal = "in";
}

function watch(entries: IntersectionObserverEntry[], source: IntersectionObserver) {
    for (const entry of entries) {
        const el = entry.target as HTMLElement | SVGElement;
        if (!entry.isIntersecting) {
            el.dataset.reveal = "ready";
            continue;
        }
        if (el.dataset.reveal === "ready") {
            if (source === details && !detailInView(entry)) continue;
            if (el.classList.contains("dashboard-scene")) {
                void showDashboard(el);
            } else {
                el.dataset.reveal = "in";
            }
        }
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
        observer ??= new IntersectionObserver(watch);
        observer.observe(el);

        // A card can be a full swipe taller than its picture. Wait for the
        // actual subject to enter before turning the page or running the tally.
        const targets = [...el.querySelectorAll<HTMLElement | SVGElement>(
            ".capability-drawing, .match-record .record-figures, .book-study .book-pair, .dashboard-scene, .broadcast-scene, .closet-scene, .body-scene"
        )];
        const dial = el.closest(".contact")?.querySelector<SVGElement>(".contact-dial");
        if (dial) targets.push(dial);
        details ??= new IntersectionObserver(watch, { threshold: [0.15, 0.3, 0.45, 0.6] });
        for (const target of targets) details.observe(target);

        // Tab navigation should land immediately on a finished, visible target.
        const finish = () => {
            observer?.unobserve(el);
            delete el.dataset.reveal;
            for (const target of targets) {
                details?.unobserve(target);
                delete target.dataset.reveal;
            }
        };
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
