import { ArrowDownRight } from "lucide-react";
import type { CSSProperties } from "react";
import { PROFILE_UPDATED, type Release } from "@/lib/profile";

// Read the years in the same ranges printed beside the entries. "Now" has no inferred start date.
const first = 2015;
const last = Number(PROFILE_UPDATED.slice(0, 4));
const yearCount = last - first + 1;
const step = 300 / yearCount;

// Constant-width engraved strokes. Make a single path per weight, so the small
// dial can drop alternate divisions without changing the scale or the pointer.
const ticks = { year: "", division: "", fine: "" };
for (let month = 0; month <= yearCount * 12; month++) {
    const angle = (month * step / 12 - 150) * Math.PI / 180;
    const point = (radius: number) =>
        `${(200 + radius * Math.sin(angle)).toFixed(1)} ${(200 - radius * Math.cos(angle)).toFixed(1)}`;
    const mark = month % 12 === 0 ? "year" : month % 2 === 0 ? "division" : "fine";
    ticks[mark] += `M${point(mark === "year" ? 127 : 140)}L${point(200)}`;
}

interface CareerDialProps {
    entry: Release;
    current: boolean;
    position: number;
    count: number;
}

function periodAngles(entry: Release) {
    const years = entry.period?.match(/\d+/g) ?? [];
    const start = Number(years[0] ?? last);
    const end = years[1] ? Number(`20${years[1]}`) : start;
    return {
        "--year-step": `${step}deg`,
        "--period-start": `${(start - first) * step - 150}deg`,
        "--period-span": `${(end - start + 1) * step}deg`,
    } as CSSProperties;
}

// The small, one-division-per-year print links to its full-size counterpart.
export function ReleaseMark({ entry }: { entry: Release }) {
    return (
        <span className="release-mark" style={periodAngles(entry)} aria-hidden="true">
            <ArrowDownRight />
        </span>
    );
}

export function CareerDial({ entry, current, position, count }: CareerDialProps) {
    return (
        <div className="career-dial" style={periodAngles(entry)} aria-hidden="true">
            <div className="years-face">
                <svg className="years-track" viewBox="0 0 400 400" stroke="currentColor" fill="none">
                    <path d={ticks.year} className="years-major" />
                    <path d={ticks.division} />
                    <path d={ticks.fine} className="years-fine" />
                </svg>
                <div className="years-range" />
                <div className="years-hand" />
            </div>
            <div className="years-caption">
                <span className="years-position label">
                    {String(position).padStart(2, "0")}
                    <span> / {String(count).padStart(2, "0")}</span>
                </span>
                <b>{current ? "Now" : entry.period}</b>
                <span className="years-org">{entry.org}</span>
            </div>
            <span className="years-start label">{first}</span>
            <span className="years-end label">Now</span>
        </div>
    );
}
