import { ArrowDown, ArrowDownRight, ArrowUpRight, Copy } from "lucide-react";
import { useState } from "react";
import { ProjectArt } from "@/components/ui/art/project-art";
import { ConfigSwitch } from "@/components/ui/config-switch";
import { copyText } from "@/components/ui/toast";
import { CONFIGS } from "@/lib/config";
import { featuredProduct, highlights, profile } from "@/lib/profile";

function MenuRole({ close, current }: { close: () => void; current: string }) {
    return (
        <div className="menu-role">
            <p className="label" id="menu-role-label">Highlights by role</p>
            <ConfigSwitch labelledBy="menu-role-label" size="sm" anchorId={current} />
            <a className="menu-feature" href="#highlights" onClick={close}>
                <div className="stack" aria-hidden="true">
                    {CONFIGS.map((id) => (
                        <div key={id} className="variant" data-variant={id}>
                            <ProjectArt art={featuredProduct(id).art} />
                        </div>
                    ))}
                </div>
                <div className="stack">
                    <span className="sr-only">View highlights for </span>
                    {CONFIGS.map((id) => (
                        <div key={id} className="variant" data-variant={id}>
                            <span>{featuredProduct(id).name}</span>
                            <span className="note">{highlights[id].outcome}</span>
                        </div>
                    ))}
                </div>
                <ArrowDownRight size={22} aria-hidden="true" />
            </a>
        </div>
    );
}

export function MenuTools({ close, chapter }: { close: () => void; chapter: string | null }) {
    const [manualCopy, setManualCopy] = useState(false);

    return (
        <div className="menu-tools">
            {chapter !== null && <MenuRole close={close} current={chapter} />}
            <div className="menu-bottom">
                <a href={profile.cv} download={profile.cvFileName} className="btn btn-primary">
                    Download CV <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href={`mailto:${profile.email}`}>
                    Email me <ArrowUpRight aria-hidden="true" />
                </a>
                <div className="menu-copy">
                    <button
                        type="button"
                        className="text-link"
                        onClick={() => copyText(profile.email, "Email copied", () => setManualCopy(true))}
                    >
                        Copy email <Copy aria-hidden="true" />
                    </button>
                    <div data-notice-slot="" />
                </div>
                <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <ArrowUpRight aria-hidden="true" />
                </a>
                {manualCopy && (
                    <input
                        className="menu-address"
                        aria-label="Copy this email address"
                        value={profile.email}
                        readOnly
                        autoFocus
                        onFocus={(event) => event.currentTarget.select()}
                        onBlur={() => setManualCopy(false)}
                    />
                )}
            </div>
        </div>
    );
}
