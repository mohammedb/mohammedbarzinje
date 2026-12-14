"use client";

import { Images, X } from "lucide-react";
import { useState } from "react";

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
            {show ? <X aria-hidden="true" /> : <Images aria-hidden="true" />}
        </button>
    );
}
