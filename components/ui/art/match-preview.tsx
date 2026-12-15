import Image from "next/image";
import ring from "@/public/art/fixture-ring.webp";
import matches from "@/public/art/matches.webp";
import team from "@/public/art/team.webp";

// One point per division. The index marks the reading from Orgside's
// sample team, separate from the match record in the Riddle spread.
const demoPerformance = 68;
const divisions = 100;

function PerformanceDial() {
    // Center the hand on the last lit division. A curved cut separates
    // each ten, leaving six complete groups and eight single marks.
    const mark = (demoPerformance - .5) * 360 / divisions;
    return (
        <div className="result-lens">
            <svg viewBox="-100 -100 200 200" className="match-scale" fill="none" aria-hidden="true">
                <g transform="rotate(-90)" strokeDashoffset="-.15">
                    <circle r="90" pathLength={divisions} strokeDasharray=".7 .3" stroke="var(--blue)" strokeWidth="18" />
                    <circle
                        r="82"
                        pathLength={divisions}
                        strokeDasharray={`${".7 .3 ".repeat(demoPerformance)}0 ${divisions - demoPerformance}`}
                        stroke="currentColor"
                        strokeWidth="34"
                    />
                </g>
                <g className="match-tens" stroke="var(--match-paper)" strokeWidth="3.6">
                    {Array.from({ length: divisions / 10 }, (_, i) => (
                        <path key={i} transform={`rotate(${36 * i})`} d="M0 -100V-65M0 -94Q34 -86 38 -52" />
                    ))}
                </g>
                <g transform={`rotate(${mark})`}>
                    <path d="M-2 -99H2L3.3 -66 0 -60 -3.3 -66Z" fill="currentColor" />
                    <circle cy="-72" r="2" fill="var(--match-paper)" />
                </g>
            </svg>
            <Image src={ring} alt={`Riddle Main team performance, ${demoPerformance}% in the Orgside demo`} unoptimized />
            <b aria-hidden="true">{demoPerformance}<span>%</span></b>
        </div>
    );
}

export function MatchPreview() {
    return (
        <div className="dashboard-scene">
            <div className="dashboard-sheets">
                <Image
                    className="match-screen"
                    src={matches}
                    alt="Orgside demo schedule with a scrim and Riddle Main vs G2 Esports, Saturday at 19:00 CET, best of five on Mirage. Until next match: 1 day, 14 hours and 33 minutes."
                    unoptimized
                />
                <Image
                    className="team-screen"
                    src={team}
                    alt="Sample team results for Riddle Main and Riddle Academy. Riddle Main’s recent form in CS2 is win, win, loss, win, draw."
                    unoptimized
                />
            </div>
            <PerformanceDial />
            <span className="match-key label">Demo data</span>
        </div>
    );
}
