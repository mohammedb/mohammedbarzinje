"use client";

import { Check, X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

type Toast = {
    id: number;
    message: string;
    ok: boolean;
    dialog: HTMLDialogElement | null;
    trigger?: HTMLButtonElement | null;
    manual?: string;
};

let current: Toast | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let serial = 0;
let request = 0;
const listeners = new Set<() => void>();

function openDialog() {
    return document.querySelector<HTMLDialogElement>("dialog[open]");
}

function emit() {
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

// Mount the live region inside the modal before its first announcement.
function watchContext(listener: () => void) {
    const observer = new MutationObserver((changes) => {
        for (const { target } of changes) {
            if (!(target instanceof HTMLDialogElement)) continue;
            // A manual selection survives close() and would mask the next preview.
            if (!target.open) {
                const selection = window.getSelection();
                if (selection && target.contains(selection.anchorNode)) selection.removeAllRanges();
            }
            request++;
            if (current && current.dialog !== openDialog()) dismiss();
            listener();
        }
    });
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    // A previous role's result must never confirm or open the new brief.
    const onConfigChange = () => {
        request++;
        if (current) dismiss();
    };
    window.addEventListener("configchange", onConfigChange);
    return () => {
        window.removeEventListener("configchange", onConfigChange);
        observer.disconnect();
    };
}

function dismiss() {
    clearTimeout(timer);
    current = null;
    emit();
}

export function toast(message: string, ok = true, trigger?: HTMLButtonElement | null, manual?: string) {
    clearTimeout(timer);
    // Contact selects the address when copying is blocked. On touch, the
    // selection still identifies its button even if it didn't receive focus.
    if (!ok && !trigger) {
        trigger = window.getSelection()?.anchorNode?.parentElement?.closest<HTMLButtonElement>(".copy-email");
    }
    current = { id: ++serial, message, ok, dialog: openDialog(), trigger, manual };
    emit();
    if (!manual) timer = setTimeout(dismiss, ok ? 2600 : 6000);
}

function copyWithSelection(text: string, dialog: HTMLDialogElement | null) {
    // Embedded browsers can block the async API. Only the top layer can take focus.
    const prior = document.activeElement;
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.tabIndex = -1;
    area.className = "copy-buffer";
    (dialog ?? document.body).appendChild(area);
    try {
        area.focus({ preventScroll: true });
        area.select();
        return document.execCommand("copy");
    } catch {
        return false;
    } finally {
        area.remove();
        if (prior instanceof HTMLElement) prior.focus({ preventScroll: true });
    }
}

export async function copyText(text: string, message: string, onBlocked?: () => void) {
    const id = ++request;
    const dialog = openDialog();
    // A second attempt can open a manual field instead of posting a new toast.
    if (current) dismiss();
    // A touch browser may leave focus on the previous element after a tap.
    const focused = document.activeElement;
    const trigger = focused instanceof HTMLButtonElement && focused.querySelector(".lucide-copy")
        ? focused
        : (dialog ?? document).querySelector<HTMLButtonElement>("button:is(:active, :hover):has(.lucide-copy)")
            ?? dialog?.querySelector<HTMLButtonElement>("button:has(.lucide-copy)");
    const stillCurrent = () => id === request && dialog === openDialog() && trigger?.isConnected !== false;
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        if (!stillCurrent()) return false;
        if (!copyWithSelection(text, dialog)) {
            if (onBlocked) onBlocked();
            else toast("Copy manually", false, trigger, text);
            return false;
        }
    }
    if (stillCurrent()) toast(message, true, trigger);
    return true;
}

function ManualCopy({ text, trigger }: { text: string; trigger: Toast["trigger"] }) {
    const group = trigger?.parentElement;
    const inline = group?.matches(".contact-direct, .menu-bottom");
    const close = () => {
        dismiss();
        // The original control is visible again once the field unmounts.
        requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
    };
    const field = (
        <div
            className={inline ? "manual-copy" : "manual-copy notice"}
            onBlur={(event) => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) dismiss();
            }}
            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    event.preventDefault();
                    event.stopPropagation();
                    close();
                }
            }}
        >
            <label className="label" htmlFor="manual-text">Copy manually</label>
            <textarea
                id="manual-text"
                readOnly
                autoFocus
                rows={text.includes("\n") ? 4 : 1}
                wrap="off"
                value={text}
                onFocus={(event) => event.currentTarget.select()}
            />
            <button type="button" aria-label="Close copy instructions" onClick={close}>
                <X size={19} aria-hidden="true" />
            </button>
        </div>
    );
    return group && inline ? createPortal(field, group) : field;
}

export function Toaster() {
    const dialog = useSyncExternalStore(watchContext, openDialog, () => null);
    const item = useSyncExternalStore(subscribe, () => current, () => null);
    const slot = dialog?.querySelector("[data-notice-slot]");
    // Leave instructions outside the button's name and the selected address.
    // The brief has its own reserved space for both kinds of feedback.
    const target = item?.ok ? item.trigger : item?.trigger?.closest(".contact-direct");
    const inline = target?.isConnected && !item?.manual && !slot?.contains(target) ? target : null;
    const notice = (
        <>
            <div role="status" aria-atomic="true" className={item && !inline && !item.manual ? "notice" : "sr-only"}>
                {item && (
                    <div key={item.id}>
                        {item.ok && <Check size={20} strokeWidth={2.3} aria-hidden="true" />}
                        {item.message}
                    </div>
                )}
            </div>
            {item && inline && createPortal(
                item.ok ? (
                    <span className="copy-confirmation" aria-hidden="true" key={item.id}>
                        <span>Copied</span> <Check size={18} aria-hidden="true" />
                    </span>
                ) : <span className="copy-hint" aria-hidden="true">{item.message}</span>,
                inline
            )}
            {item?.manual && <ManualCopy key={item.id} text={item.manual} trigger={item.trigger} />}
        </>
    );
    return dialog ? createPortal(notice, slot ?? dialog) : notice;
}
