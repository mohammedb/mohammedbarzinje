import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/profile";

// The quick CV action occupies reserved header space when the main action is offscreen.
export function ActionDock({ visible }: { visible: boolean }) {
    // A keyboard scroll can bring the inline CV back into view while
    // this link still has focus. Let the user finish with it first.
    const [focused, setFocused] = useState(false);
    const available = visible || focused;

    return (
        <a
            href={profile.cv}
            download={profile.cvFileName}
            aria-label="Download CV"
            className="quick-cv text-link"
            data-visible={available}
            inert={!available}
            onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
            onBlur={() => setFocused(false)}
        >
            <span className="cv-verb">Download</span> CV
            <span className="nav-arrow" aria-hidden="true"><ArrowDown size={16} /></span>
        </a>
    );
}
