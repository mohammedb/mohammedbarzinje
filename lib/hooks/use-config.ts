"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_CONFIG, isConfigId, type ConfigId } from "@/lib/config";

const EVENT = "configchange";

function read(): ConfigId {
    const value = document.documentElement.getAttribute("data-config");
    return isConfigId(value) ? value : DEFAULT_CONFIG;
}

// History can restore a hash entry from before the recruiter changed roles.
function restoreFromHistory() {
    if (window.location.pathname !== "/") return;
    const param = new URLSearchParams(window.location.search).get("for");
    const next = isConfigId(param) ? param : DEFAULT_CONFIG;
    if (next === read()) return;
    document.documentElement.setAttribute("data-config", next);
    window.dispatchEvent(new Event(EVENT));
}

let subscribers = 0;
function subscribe(onChange: () => void) {
    window.addEventListener(EVENT, onChange);
    if (++subscribers === 1) window.addEventListener("popstate", restoreFromHistory);
    return () => {
        window.removeEventListener(EVENT, onChange);
        if (--subscribers === 0) window.removeEventListener("popstate", restoreFromHistory);
    };
}

// Updates the page and the URL (?for=) without a navigation, so the link stays shareable.
export function setConfig(next: ConfigId) {
    document.documentElement.setAttribute("data-config", next);

    const url = new URL(window.location.href);
    if (next === DEFAULT_CONFIG) {
        url.searchParams.delete("for");
    } else {
        url.searchParams.set("for", next);
    }
    window.history.replaceState(null, "", url);

    window.dispatchEvent(new Event(EVENT));
}

export function useConfig(): ConfigId {
    return useSyncExternalStore(subscribe, read, () => DEFAULT_CONFIG);
}
