"use client";

import { useSyncExternalStore } from "react";

// Native scrolling for touch, small windows, or reduced motion. React to OS changes too.
const native = "(max-width: 767px), (any-pointer: coarse), (prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
    const media = window.matchMedia(native);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
}

export function useIsMobile() {
    return useSyncExternalStore(subscribe, () => window.matchMedia(native).matches, () => true);
}
