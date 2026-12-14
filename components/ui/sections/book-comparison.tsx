"use client";

import { BookOpen, ChevronsLeftRight, SquareSplitHorizontal } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useId, useState } from "react";

// The gallery leads with the transformation. The AI feature opens on the
// finished book. Both use the original photo and cover.
export function BookComparison({ compare = false }: { compare?: boolean }) {
    const id = useId();
    const [open, setOpen] = useState(compare);
    const [selection, setSelection] = useState<number>();
    const photo = selection ?? 50;
    return (
        <div className="book-comparison">
            <button
                type="button"
                aria-controls={id}
                aria-expanded={open}
                aria-label={open ? "View book" : "Compare the sample photo and the illustration"}
                className="book-toggle"
                onClick={() => setOpen(!open)}
            >
                {open ? <BookOpen aria-hidden="true" /> : <SquareSplitHorizontal aria-hidden="true" />}
                <span>{open ? "View book" : "Compare"}</span>
            </button>
            <div
                id={id}
                hidden={!open}
                className="book-pair"
                data-adjusted={selection !== undefined}
                style={{ "--photo-share": `${photo}%` } as CSSProperties}
            >
                {/* ProjectArt already describes both originals. These are crops of the same pair. */}
                <Image src="/art/portrait-sample.webp" alt="" width={1800} height={2250} unoptimized />
                <div className="book-illustration">
                    <Image src="/art/papriko.webp" alt="" width={1200} height={1200} unoptimized />
                </div>
                <input
                    type="range"
                    tabIndex={0}
                    aria-label="Compare the sample photo and AI cover"
                    aria-valuetext={`${photo}% photo, ${100 - photo}% illustration`}
                    value={photo}
                    onChange={(event) => setSelection(event.currentTarget.valueAsNumber)}
                />
                <span className="book-divider" aria-hidden="true"><ChevronsLeftRight /></span>
            </div>
        </div>
    );
}
