"use client";

import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";

export function useDisclosure(initialOpen = false) {
    const [open, setOpen] = useState(initialOpen);
    const openedBy = useRef<HTMLButtonElement | null>(null);

    function toggle(event: MouseEvent<HTMLButtonElement>) {
        openedBy.current = open ? null : event.currentTarget;
        setOpen(!open);
    }

    useLayoutEffect(() => {
        const trigger = openedBy.current;
        if (!open || !trigger) return;
        openedBy.current = null;

        // Opening a wide row can wrap the question as its answer moves
        // alongside it. Measure both after layout, including the full answer
        // height while the panel is still animating.
        const panel = document.getElementById(trigger.getAttribute("aria-controls") ?? "");
        if (!panel?.firstElementChild) return;
        const { top, bottom } = trigger.getBoundingClientRect();
        const panelBottom = panel.getBoundingClientRect().top + panel.firstElementChild.scrollHeight;
        const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        const missing = Math.max(bottom, panelBottom) + 16 - window.innerHeight;
        const distance = Math.min(missing, top - header - 16);
        if (distance > 0) window.scrollBy({ top: distance });
    }, [open]);

    return { open, toggle };
}
