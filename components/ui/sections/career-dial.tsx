import type { CSSProperties } from "react";
import { PROFILE_UPDATED, type Release } from "@/lib/profile";

// Read the years in the same ranges printed beside the entries. "Now" has no inferred start date.
const first = 2015;
const last = Number(PROFILE_UPDATED.slice(0, 4));
const step = 300 / (last - first + 1);

export function CareerDial({ entry, current }: { entry: Release; current: boolean }) {
    const years = entry.period?.match(/\d+/g) ?? [];
    const start = Number(years[0] ?? last);
    const end = years[1] ? Number(`20${years[1]}`) : start;
    const angles = {
        "--period-start": `${(start - first) * step - 150}deg`,
        "--period-span": `${(end - start + 1) * step}deg`,
    } as CSSProperties;

    return (
        <div className="career-dial" style={angles} aria-hidden="true">
            <div className="years-track" />
            <div className="years-range" />
            <div className="years-hand" />
            <div className="years-caption">
                <b>{current ? "Now" : entry.period}</b>
                <span>{entry.org}</span>
            </div>
            <span className="years-start label">{first}</span>
            <span className="years-end label">Now</span>
        </div>
    );
}
