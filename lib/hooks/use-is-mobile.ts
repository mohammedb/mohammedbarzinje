"use client";

import { useSyncExternalStore } from "react";

// Opt in only on large screens with a mouse or trackpad. Keep hybrid devices native too.
const native = "(width < 48rem), (any-pointer: coarse), (pointer: none), (hover: none), (prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
    const media = window.matchMedia(native);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
}

export function useIsMobile() {
    return useSyncExternalStore(subscribe, () => window.matchMedia(native).matches, () => true);
}
