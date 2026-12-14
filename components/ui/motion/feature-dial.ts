import { DEFAULT_CONFIG } from "@/lib/config";

// The feature has one date link per role. Give their decorative rings a
// common reading so the next visible ring continues from the current angle,
// even halfway through a turn. ReleaseMark owns all the date calculations.
export function connectFeatureDial(stack: HTMLElement) {
    const marks = Array.from(stack.querySelectorAll<HTMLElement>(".feature-credit .release-mark"));
    if (marks.length < 2) return;

    const sync = () => {
        const role = document.documentElement.dataset.config ?? DEFAULT_CONFIG;
        const mark = marks.find((item) => item.closest<HTMLElement>("[data-variant]")?.dataset.variant === role);
        if (!mark) return;
        stack.style.setProperty("--selected-start", mark.style.getPropertyValue("--period-start"));
        stack.style.setProperty("--selected-span", mark.style.getPropertyValue("--period-span"));
        stack.dataset.linkedDial = "";
    };

    sync();
    window.addEventListener("configchange", sync);
    return () => {
        window.removeEventListener("configchange", sync);
        delete stack.dataset.linkedDial;
        stack.style.removeProperty("--selected-start");
        stack.style.removeProperty("--selected-span");
    };
}
