import Image from "next/image";
import fixture from "@/public/art/fixture-pairing.webp";
import days from "@/public/art/fixture-day.webp";
import hours from "@/public/art/fixture-hour.webp";
import minutes from "@/public/art/fixture-minute.webp";
import ring from "@/public/art/fixture-ring.webp";
import matches from "@/public/art/matches.webp";
import team from "@/public/art/team.webp";

// One snapshot from the public demo, including its original countdown digits.
// These are scales for a week, a day and an hour, not a running clock.
const countdown = [
    { unit: "Days", src: days, value: 1, divisions: 7 },
    { unit: "Hrs", src: hours, value: 14, divisions: 24 },
    { unit: "Min", src: minutes, value: 33, divisions: 60 },
];

function Scale({ value, divisions }: { value: number; divisions: number }) {
    // Both strokes start at twelve. Give every tick a fifth of a division
    // of air and leave the remaining part of the ink stroke blank.
    return (
        <svg viewBox="-100 -100 200 200" className="match-scale" fill="none" strokeWidth="33" aria-hidden="true">
            <g transform="rotate(-90)" strokeDashoffset="-.1">
                <circle r="83" pathLength={divisions} strokeDasharray=".8 .2" />
                <circle r="83" pathLength={divisions} strokeDasharray={`${".8 .2 ".repeat(value)}0 ${divisions - value}`} />
            </g>
        </svg>
    );
}

export function MatchPreview() {
    return (
        <div className="dashboard-scene">
            <div className="dashboard-sheets">
                <Image
                    className="match-screen"
                    src={matches}
                    alt="Orgside demo schedule with a match countdown and a scrim"
                    unoptimized
                />
                <Image
                    className="team-screen"
                    src={team}
                    alt="Sample results and recent form for Riddle Main and Riddle Academy"
                    unoptimized
                />
                <div className="result-lens">
                    <Scale value={68} divisions={100} />
                    <Image src={ring} alt="Riddle Main team performance, 68% in the demo" unoptimized />
                </div>
            </div>
            <div className="match-closeup">
                <Image
                    className="match-pairing"
                    src={fixture}
                    alt="Riddle Main vs G2 Esports, Saturday at 19:00 CET, best of five on Mirage"
                    unoptimized
                />
                <div className="match-clocks" role="img" aria-label="1 day, 14 hours and 33 minutes until the next match">
                    {countdown.map(({ unit, src, value, divisions }) => (
                        <div key={unit}>
                            <Scale value={value} divisions={divisions} />
                            <Image src={src} alt="" unoptimized />
                            <span>{unit}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="match-key label">
                <span>Demo data</span>
                <span aria-hidden="true">Until next match</span>
            </div>
        </div>
    );
}
