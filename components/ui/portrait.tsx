import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import Image from "next/image";
import { Dial } from "@/components/ui/art/dial";
import { portraitPreview } from "@/components/ui/hero/preview";
import { Reflection } from "@/components/ui/hero/reflection";
import { profile } from "@/lib/profile";

// Inline the hand-traced silhouette at build time so even the preview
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
        </figure>
    );
}
