"use client";

import { Copy, Eye, X } from "lucide-react";
import { Fragment, useRef } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { copyText, toast } from "@/components/ui/toast";
import { CONFIGS } from "@/lib/config";
import { useConfig } from "@/lib/hooks/use-config";
import { configurations, hiringSummary } from "@/lib/profile";

function SummaryFields({ block }: { block: string }) {
    return (
        <span className="brief-fields">
            {block.split("\n").map((line, index) => {
                const split = line.indexOf(":") + 1;
                // Narrow previews can wrap at the domain or query without
                // inserting spaces or soft hyphens into a copied address.
                const parts = line.slice(split).split(/(?<=www\.)|(?=\/\?|@)/);
                return (
                    <Fragment key={line}>
                        {index > 0 && "\n"}
                        <span className="brief-field">
                            <span className="brief-key">{line.slice(0, split)}</span>
                            {parts.map((part, i) => (
                                <Fragment key={part}>{i > 0 && <wbr />}{part}</Fragment>
                            ))}
                        </span>
                    </Fragment>
                );
            })}
        </span>
    );
}

// Set the note as one selectable paragraph. Its actual line breaks survive
// native Copy, including in WebKit, which collapses gaps between paragraphs.
function SummaryNote({ text }: { text: string }) {
    const [identity, ...paragraphs] = text.split("\n\n");
    const [name, byline] = identity.split("\n");
    const [role, ...location] = byline.split(", ");

    return (
        <p className="brief-note">
            <span className="brief-identity">
                <svg className="brief-stamp" viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="41" fill="var(--accent)" />
                    <circle cx="50" cy="50" r="46" pathLength="30" fill="none" stroke="currentColor"
                        strokeWidth="6" strokeDasharray=".16 .84" strokeDashoffset=".58" />
                    <path d="M50 0v8" stroke="currentColor" strokeWidth="4" />
                </svg>
                <strong className="brief-name">{name}</strong>{"\n"}
                <strong>{role}</strong>, <span className="brief-location">{location.join(", ")}</span>
            </span>
            {paragraphs.map((block) => (
                <Fragment key={block}>
                    {"\n\n"}
                    {block.includes("\n")
                        ? <SummaryFields block={block} />
                        : <span className="brief-paragraph">{block}</span>}
                </Fragment>
            ))}
        </p>
    );
}

export function SummaryActions() {
    const preview = useRef<HTMLDialogElement>(null);
    const body = useRef<HTMLDivElement>(null);
    const active = useConfig();
    const text = hiringSummary(active);

    const openPreview = () => {
        if (!preview.current?.open) preview.current?.showModal();
        if (body.current) body.current.scrollTop = 0;
    };

    const clearSelection = () => {
        const selection = window.getSelection();
        if (selection && body.current?.contains(selection.anchorNode)) selection.removeAllRanges();
    };

    const copy = async () => {
        const copied = await copyText(text, "Summary copied", () => {
            // In-app browsers can deny both clipboard methods. Make the entire
            // note available to the native Copy command in that case.
            openPreview();
            const note = body.current?.querySelector("p");
            if (note) window.getSelection()?.selectAllChildren(note);
            toast("Text selected. Use Copy.", false);
        });
        // A successful retry can leave the manual selection in place on touch.
        if (copied) clearSelection();
    };

    return (
        <>
            <div className="summary-control">
                <button
                    type="button"
                    className="summary-preview"
                    aria-haspopup="dialog"
                    title="Preview hiring summary"
                    onClick={openPreview}
                >
                    <Eye aria-hidden="true" />
                    <span className="stack">
                        {CONFIGS.map((id) => (
                            <span key={id} data-variant={id} className="variant">
                                {configurations[id].label} hiring summary
                            </span>
                        ))}
                    </span>
                </button>
                <button type="button" className="summary-copy" aria-label="Copy summary" title="Copy summary" onClick={copy}>
                    <span>Copy</span> <Copy aria-hidden="true" />
                </button>
            </div>
            <dialog
                ref={preview}
                className="paper brief"
                aria-labelledby="brief-title"
                data-lenis-prevent=""
                onClose={clearSelection}
                onClick={(event) => {
                    if (event.target === event.currentTarget) preview.current?.close();
                }}
            >
                <div className="brief-head">
                    <h3 id="brief-title" className="label"><BrandMark /> Hiring summary</h3>
                    <button type="button" aria-label="Close preview" onClick={() => preview.current?.close()}>
                        <X aria-hidden="true" />
                    </button>
                </div>
                <div className="brief-body" ref={body} tabIndex={0} role="region" aria-label="Summary text">
                    <SummaryNote text={text} />
                </div>
                <div className="brief-foot" data-notice-slot="">
                    <button type="button" onClick={copy} className="btn btn-dark btn-sm">
                        Copy summary <Copy aria-hidden="true" />
                    </button>
                    <p className="note">Paste it into an email or ATS note.</p>
                </div>
            </dialog>
        </>
    );
}
