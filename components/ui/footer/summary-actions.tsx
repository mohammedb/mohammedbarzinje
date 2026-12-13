import { Copy, Eye, X } from "lucide-react";
import { useRef } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { copyText, toast } from "@/components/ui/toast";
import { useConfig } from "@/lib/hooks/use-config";
import { hiringSummary } from "@/lib/profile";

export function SummaryActions() {
    const preview = useRef<HTMLDialogElement>(null);
    const body = useRef<HTMLDivElement>(null);
    const active = useConfig();
    const text = hiringSummary(active);

    const openPreview = () => {
        if (!preview.current?.open) preview.current?.showModal();
        if (body.current) body.current.scrollTop = 0;
    };

    const copy = () => copyText(text, "Summary copied", () => {
        // In-app browsers can deny both clipboard methods. Make the entire
        // note available to the native Copy command in that case.
        openPreview();
        const note = body.current?.querySelector("p");
        if (note) window.getSelection()?.selectAllChildren(note);
        toast("Couldn't copy. Use Copy on the selection.", false);
    });

    return (
        <>
            <div className="summary-control">
                <button type="button" onClick={copy} className="btn btn-ghost btn-sm">
                    Copy summary <Copy aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className="text-link summary-preview"
                    aria-label="Preview hiring summary"
                    aria-haspopup="dialog"
                    onClick={openPreview}
                >
                    Preview <Eye aria-hidden="true" />
                </button>
            </div>
            <dialog
                ref={preview}
                className="paper brief"
                aria-labelledby="brief-title"
                data-lenis-prevent=""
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
                    <p>{text}</p>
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
