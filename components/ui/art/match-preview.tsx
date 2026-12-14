import Image from "next/image";
import ring from "@/public/art/fixture-ring.webp";
import matches from "@/public/art/matches.webp";
import team from "@/public/art/team.webp";

// One point per division. The index marks the reading from Orgside's
// sample team, separate from the match record in the Riddle spread.
const demoPerformance = 68;
const divisions = 100;

function PerformanceDial() {
    const mark = demoPerformance * 360 / divisions;
    return (
        <div className="result-lens">
            <svg viewBox="-100 -100 200 200" className="match-scale" fill="none" aria-hidden="true">
                <g transform="rotate(-90)" strokeWidth="30" strokeDashoffset="-.16">
                    <circle r="92" pathLength={divisions} strokeDasharray=".68 .32" stroke="var(--blue)" strokeWidth="14" />
                    <circle
                        r="84"
                        pathLength={divisions}
                        strokeDasharray={`${".68 .32 ".repeat(demoPerformance)}0 ${divisions - demoPerformance}`}
                        stroke="currentColor"
                    />
                    <circle r="83" stroke="var(--match-paper)" strokeWidth="2" />
                    <g transform={`rotate(${mark})`}>
                        <path d="M66 -2H100V2H66L61 0Z" fill="currentColor" />
                        <circle cx="94" r="1.35" fill="var(--match-paper)" />
                    </g>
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
