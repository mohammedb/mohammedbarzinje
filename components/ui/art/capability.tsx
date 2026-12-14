import type { CSSProperties } from "react";
import type { capabilities } from "@/lib/profile";

type Skill = (typeof capabilities)[number];

// Each large division is a week. Seven shallow cuts mark its days.
function Weeks({ count }: { count: number }) {
    return (
        <>
            <circle r="124" pathLength={count} strokeWidth="70" strokeDasharray=".94 .06" strokeDashoffset="-.03" />
            <circle r="148" pathLength={count * 7} stroke="var(--canvas)" strokeWidth="25" strokeDasharray=".18 .82" strokeDashoffset="-.41" />
            <circle r="82" pathLength={count} strokeWidth="4" strokeDasharray=".68 .32" strokeDashoffset="-.16" />
        </>
    );
}

// One bar per store in the lower bound. Leave the plus on the figure.
function Stores({ count }: { count: number }) {
    return (
        <>
            <circle r="127" pathLength={count} strokeWidth="64" strokeDasharray=".48 .52" strokeDashoffset="-.26" />
            <circle r="150" stroke="var(--canvas)" strokeWidth="5" />
            <circle r="86" pathLength={count} strokeWidth="6" strokeDasharray=".25 .75" strokeDashoffset="-.375" />
        </>
    );
}

// Hold the inside edge still. Each additional year extends the outside
// edge by one step, from the start of Riddle to the end of the decade.
function Years({ count }: { count: number }) {
    return (
        <>
            {Array.from({ length: count }, (_, year) => {
                const depth = 18 + 6 * year;
                return (
                    <circle
                        key={year}
                        r={89 + depth / 2}
                        strokeWidth={depth}
                        pathLength={count}
                        strokeDasharray={`.92 ${count - .92}`}
                        strokeDashoffset={-year - .04}
                    />
                );
            })}
            <circle r="82" pathLength={count} strokeWidth="4" strokeDasharray=".92 .08" strokeDashoffset="-.04" />
        </>
    );
}

const scales = {
    product: { Drawing: Weeks, unit: "Weeks" },
    growth: { Drawing: Stores, unit: "Stores" },
    leadership: { Drawing: Years, unit: "Years" },
};

export function Capability({ group }: { group: Skill }) {
    const { Drawing, unit } = scales[group.key];
    const mask = `scale-${group.key}`;
    return (
        <svg
            viewBox="0 0 396 324"
            className="capability-drawing"
            style={{ "--intervals": group.count } as CSSProperties}
            fill="none"
            aria-hidden="true"
        >
            <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="396" height="324">
                <rect width="396" height="324" fill="white" fillOpacity=".24" />
                <circle
                    className="scale-sweep"
                    transform="translate(198 162) rotate(-90)"
                    r="119"
                    pathLength="100"
                    stroke="white"
                    strokeWidth="88"
                    strokeDasharray="100 100"
                />
            </mask>
            <g className="capability-scale" mask={`url(#${mask})`}>
                <g transform="translate(198 162) rotate(-90)" stroke="currentColor">
                    <Drawing count={group.count} />
                </g>
            </g>
            <text x="195" y="185">{group.count}{group.key === "growth" && "+"}</text>
            <text x="198" y="217" className="skill-unit">{unit}</text>
        </svg>
    );
}
