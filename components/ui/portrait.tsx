import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import Image from "next/image";
import { Dial } from "@/components/ui/art/dial";
import { portraitPreview } from "@/components/ui/hero/preview";
import { Reflection } from "@/components/ui/hero/reflection";
import { CONFIGS } from "@/lib/config";
import { highlights, profile } from "@/lib/profile";

// Inline the original 760-byte silhouette at build time so even the preview
// can paint without waiting for a separate CSS mask request.
const mask = readFileSync(join(process.cwd(), "public/art/profile-mask.svg"), "base64");
const cropStyle = { "--portrait-mask": `url(data:image/svg+xml;base64,${mask})` } as CSSProperties;

export function Portrait() {
    return (
        <figure className="portrait">
            <div className="portrait-print">
                <Dial className="portrait-dial" />
                <div className="portrait-crop" style={cropStyle}>
                    <Image
                        src="/art/portrait.webp"
                        alt={`Portrait of ${profile.name}`}
                        width={800}
                        height={800}
                        placeholder={portraitPreview}
                        unoptimized
                        preload
                    />
                    <Reflection />
                </div>
            </div>
            <figcaption className="portrait-note">
                <span className="lapel" aria-hidden="true">
                    {/* Fit by height to keep the bend at 45° as the caption moves. */}
                    <svg viewBox="0 0 100 100" preserveAspectRatio="xMinYMin meet" fill="none">
                        <path d="M0 0 100 100H600" stroke="currentColor" vectorEffect="non-scaling-stroke" />
                    </svg>
                </span>
                <a className="stack" href="#highlights">
                    {CONFIGS.map((id) => (
                        <span key={id} data-variant={id} className="variant">
                            <span className="label">
                                <span className="sr-only">Explore highlights from </span>
                                {highlights[id].org}
                                <span className="sr-only">. </span>
                                <ArrowDownRight size={16} aria-hidden="true" />
                            </span>
                            <span>{highlights[id].outcome}</span>
                        </span>
                    ))}
                </a>
            </figcaption>
        </figure>
    );
}
