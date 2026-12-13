"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

type Toast = { id: number; message: string; ok: boolean };

let current: Toast | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function emit() {
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function toast(message: string, ok = true) {
    current = { id: Date.now(), message, ok };
    emit();
    clearTimeout(timer);
    timer = setTimeout(() => {
        current = null;
        emit();
    }, 2400);
}

export async function copyText(text: string, message: string) {
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        // In-app browsers (LinkedIn, Instagram) often block the async clipboard API
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        const prior = document.activeElement;
        (document.querySelector("dialog[open]") ?? document.body).appendChild(area);
        let copied = false;
        try {
            area.select();
            copied = document.execCommand("copy");
        } catch {
            // Some embedded browsers disable both clipboard APIs.
        } finally {
            area.remove();
            if (prior instanceof HTMLElement) prior.focus({ preventScroll: true });
        }
        if (!copied) {
            toast("Couldn't copy. Select the text instead.", false);
            return false;
        }
    }
    toast(message);
    return true;
}

export function Toaster() {
    const reduce = useReducedMotion();
    const item = useSyncExternalStore(
        subscribe,
        () => current,
        () => null
    );

    const notice = (
        <div role="status" aria-live="polite" className="notice">
            <AnimatePresence>
                {item && (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {item.ok && <Check size={18} strokeWidth={2.25} aria-hidden="true" />}
                        {item.message}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
    // A native modal sits above all document stacking contexts.
    const modal = item && document.querySelector("dialog[open]");
    return modal ? createPortal(notice, modal) : notice;
}
