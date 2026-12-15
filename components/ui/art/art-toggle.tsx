"use client";

import { X } from "lucide-react";
import { useState } from "react";

// The second print shares the arrows' square ends and 45-degree stroke.
function Prints() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="square" aria-hidden="true">
            <path d="M2 7V21H17" />
            <rect x="6.5" y="3" width="15" height="13.5" rx="1.15" />
            <circle cx="10.75" cy="7.25" r="1.65" stroke="none" fill="currentColor" />
            <path d="M8 16l8.5-8.5 4.5 4.5" />
        </svg>
    );
}

// Touch screens can hold the same second view as a hover. The rest of
// the artwork still belongs to the project's main link.
export function ArtToggle({ label }: { label: string }) {
    const [show, setShow] = useState(false);
    return (
        <button
            type="button"
            className="art-toggle"
            aria-label={label}
            aria-pressed={show}
            onClick={() => setShow(!show)}
        >
            {show ? <X aria-hidden="true" /> : <Prints />}
        </button>
    );
}
