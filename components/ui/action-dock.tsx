import { ArrowDown } from "lucide-react";
import { profile } from "@/lib/profile";

// The quick CV action occupies reserved header space when the main action is offscreen.
export function ActionDock({ visible }: { visible: boolean }) {
    return (
        <a
            href={profile.cv}
            download={profile.cvFileName}
            aria-label="Download CV"
            className="quick-cv text-link"
            data-visible={visible}
            inert={!visible}
        >
            <span>Download</span> CV <ArrowDown size={16} aria-hidden="true" />
        </a>
    );
}
