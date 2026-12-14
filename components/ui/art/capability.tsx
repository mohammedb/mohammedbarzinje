import type { CSSProperties } from "react";
import type { capabilities } from "@/lib/profile";

type Skill = (typeof capabilities)[number];

// One disc per week. Cut seven day marks into a single broad rim so
// the stack is still countable beside the narrowest phone caption.
function Weeks({ count }: { count: number }) {
    return (
        <>
            <defs>
                <linearGradient id="week-gold" x1="0" y1=".35" x2=".85" y2="1">
                    <stop stopColor="#ffdc91" />
                    <stop offset="1" stopColor="#ffb34e" />
                </linearGradient>
                <g id="week">
                    <circle r="105" fill="var(--canvas)" />
                    <circle r="86" stroke="url(#week-gold)" strokeWidth="28" />
                    <circle r="90" stroke="var(--canvas)" strokeWidth="22" pathLength="7" strokeDasharray=".12 .88" strokeDashoffset=".31" />
                </g>
            </defs>
            <g transform="translate(198 150) rotate(-21) scale(.96 1.18)">
                {Array.from({ length: count }, (_, i) => (
                    <g key={i} transform={`translate(${50 * (i - (count - 1) / 2)} 0) rotate(-90)`}>
                        <use href="#week" className="week-layer" />
                    </g>
                ))}
            </g>
            <text x="262" y="162">{count}</text>
            <text x="266" y="179" className="skill-unit">WEEKS</text>
        </>
    );
}

// Thirty index pins mark the lower bound. The plus stays on the figure.
function Stores({ count }: { count: number }) {
    return (
        <>
            <defs>
                <g id="store">
                    <path d="M-9 -24H9V16L0 29L-9 16Z" fill="#91c3ff" stroke="var(--canvas)" strokeWidth="2" />
                    <circle cy="-12" r="4.5" fill="var(--canvas)" />
                </g>
            </defs>
            <g transform="translate(198 150)">
                {Array.from({ length: count }, (_, i) => {
                    const angle = 360 * (i + .5) / count;
                    const radians = angle * Math.PI / 180;
                    const x = (175 * Math.sin(radians)).toFixed(2);
                    const y = (-121 * Math.cos(radians)).toFixed(2);
                    return (
                        <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
                            <use href="#store" className="store-marker" style={{ "--marker": i } as CSSProperties} />
                        </g>
                    );
                })}
            </g>
            <text x="195" y="188">{count}+</text>
            <text x="198" y="205" className="skill-unit">STORES</text>
        </>
    );
}

// Each year at Riddle opens one blade of the aperture.
function Years({ count }: { count: number }) {
    return (
        <>
            <defs>
                <path
                    id="blade"
                    d="M-57 -62Q-84 -92 -56 -139A150 150 0 0 1 29 -147Q-33 -124 -12 -83Z"
                    fill="var(--lime)"
                    stroke="var(--canvas)"
                    strokeWidth="5"
                />
            </defs>
            <g transform="translate(198 150)">
                {Array.from({ length: count }, (_, i) => (
                    <g key={i} transform={`rotate(${360 * i / count})`}><use href="#blade" className="year-blade" /></g>
                ))}
            </g>
            <text x="194" y="188">{count}</text>
            <text x="198" y="205" className="skill-unit">YEARS</text>
        </>
    );
}

export function Capability({ group }: { group: Skill }) {
    const Drawing = { product: Weeks, growth: Stores, leadership: Years }[group.key];
    return (
        <svg viewBox="0 0 396 300" className="capability-drawing" fill="none" aria-hidden="true">
            <Drawing count={group.count} />
        </svg>
    );
}
