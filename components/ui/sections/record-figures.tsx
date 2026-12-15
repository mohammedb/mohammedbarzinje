import { type CSSProperties, useId } from "react";
import { matchRecord, riddleRecord } from "@/lib/profile";

const { wins, losses } = riddleRecord;
export const matchCount = wins + losses;

// Each tick is one match. The two colors show totals, independent of play order.
export function MatchTally() {
    return (
        <svg className="match-tally" viewBox={`0 0 ${matchCount * 10} 18`} preserveAspectRatio="none" aria-hidden="true" strokeWidth="18" strokeDasharray="6 4">
            <path d={`M0 9h${wins * 10}`} stroke="var(--accent)" />
            <path d={`M${wins * 10} 9h${losses * 10}`} stroke="currentColor" />
        </svg>
    );
}

// Lock the numeral to the length of the tally at both print sizes.
export function RecordFigures() {
    const id = useId();
    return (
        <span className="record-figures" style={{ "--matches": matchCount } as CSSProperties}>
            <svg className="record-type" viewBox="0 0 280 122" role="img" aria-label={`${wins} wins, ${losses} loss`}>
                <text id={id} className="record-value" x="-7.7" y="120" dx="0 -7 -8 -10" dy="0 0 -10 10" textLength="292.5" lengthAdjust="spacingAndGlyphs" fill="currentColor">
                    {matchRecord}
                </text>
                <use href={`#${id}`} className="record-stripes" display="none" aria-hidden="true" />
            </svg>
            <MatchTally />
        </span>
    );
}
