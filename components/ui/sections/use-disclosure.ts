"use client";

import { useState, type MouseEvent } from "react";

export function useDisclosure(initialOpen = false) {
    const [open, setOpen] = useState(initialOpen);

    function toggle(event: MouseEvent<HTMLButtonElement>) {
        if (!open) {
            const trigger = event.currentTarget;
            const panel = document.getElementById(trigger.getAttribute("aria-controls") ?? "");
            // The inner wrapper retains its scroll height while the grid row is
            // closed. Reveal only the missing lines and keep the trigger in view.
            const height = panel?.firstElementChild?.scrollHeight ?? 0;
            const { top, bottom } = trigger.getBoundingClientRect();
            const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
            const missing = bottom + height + 16 - window.innerHeight;
            const distance = Math.min(missing, top - header - 16);
            // Native scrolling follows the same reduced-motion rule as anchors.
            if (distance > 0) window.scrollBy({ top: distance });
        }
        setOpen(!open);
    }

    return { open, toggle };
}
