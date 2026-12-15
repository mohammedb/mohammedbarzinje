import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import Image from "next/image";
import { Dial } from "@/components/ui/art/dial";
import { portraitPreview } from "@/components/ui/hero/preview";
import { Reflection } from "@/components/ui/hero/reflection";
import { profile } from "@/lib/profile";

// Keep the preview on the frame while the full image decodes. An image's
// own placeholder can clear a frame or two before the photo paints.
const mask = readFileSync(join(process.cwd(), "public/art/profile-mask.svg"), "base64");
const cropStyle = {
    "--portrait-mask": `url(data:image/svg+xml;base64,${mask})`,
    backgroundImage: `url(${portraitPreview})`,
} as CSSProperties;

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
                        unoptimized
                        preload
                    />
                    <Reflection />
                </div>
            </div>
        </figure>
    );
}
