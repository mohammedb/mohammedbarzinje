import Image from "next/image";
import { Dial } from "@/components/ui/art/dial";
import { CONFIGS } from "@/lib/config";
import { highlights, profile } from "@/lib/profile";

export function Portrait() {
    return (
        <figure className="portrait">
            <div className="portrait-print">
                <Dial className="portrait-dial" />
                <div className="portrait-crop">
                    <Image
                        src="/art/portrait.webp"
                        alt={`Portrait of ${profile.name}`}
                        width={800}
                        height={800}
                        unoptimized
                        preload
                    />
                </div>
            </div>
            <figcaption className="portrait-note">
                <span className="leader" aria-hidden="true" />
                <span className="stack">
                    {CONFIGS.map((id) => (
                        <span key={id} data-variant={id} className="variant">
                            <span className="label">{highlights[id].org}</span>
                            <span>{highlights[id].outcome}</span>
                        </span>
                    ))}
                </span>
            </figcaption>
        </figure>
    );
}
