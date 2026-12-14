import type { CSSProperties } from "react";
import type { capabilities } from "@/lib/profile";

type Skill = (typeof capabilities)[number];

// The front of each week has seven long marks. Its edge and grooves refer
// back to the gold festival dial. Put the figure inside the leading disc.
function Weeks({ count }: { count: number }) {
    return (
        <>
            <defs>
                <linearGradient id="week-face" x1="0" y1=".25" x2=".9" y2=".72">
                    <stop stopColor="#ffd891" />
                    <stop offset=".18" stopColor="#fff2d9" />
                    <stop offset=".48" stopColor="#daa34f" />
                    <stop offset=".69" stopColor="#ffca69" />
                    <stop offset=".86" stopColor="#fff1c9" />
                    <stop offset="1" stopColor="#e6ac5d" />
                </linearGradient>
                <linearGradient id="week-edge">
                    <stop stopColor="#784114" />
                    <stop offset=".25" stopColor="#f1b65d" />
                    <stop offset=".33" stopColor="#ffe9ba" />
                    <stop offset=".58" stopColor="#87400d" />
                    <stop offset=".87" stopColor="#ebb868" />
                    <stop offset="1" stopColor="#75400f" />
                </linearGradient>
                <g id="week" stroke="var(--canvas)" strokeWidth="1.5">
                    <path d="M-100 0V17a100 100 0 0 0 200 0V0Z" fill="url(#week-edge)" />
                    <path d="M-100 8a100 100 0 0 0 200 0" />
                    <circle r="100" fill="url(#week-face)" />
                    <circle r="95" fill="var(--canvas)" />
                    <g stroke="url(#week-face)">
                        <circle r="83" pathLength="168" strokeWidth="15" strokeDasharray="1 1" className="day-marks" />
                        <circle r="82" pathLength="168" strokeWidth="24" strokeDasharray="1 23" />
                        <circle r="69" />
                    </g>
                </g>
            </defs>
            <g transform="translate(198 149) rotate(-22)">
                {Array.from({ length: count }, (_, i) => (
                    <g key={i} transform={`translate(${50 * i - 75} 0) scale(.88 1.18) rotate(-90)`}>
                        <use href="#week" className="week-layer" />
                    </g>
                ))}
            </g>
            <text x="264" y="161">{count}</text>
            <text x="271" y="178" className="skill-unit">WEEKS</text>
        </>
    );
}

// Thirty markers give the lower bound. The plus sign stays on the figure.
function Stores({ count }: { count: number }) {
    return (
        <>
            <defs>
                <linearGradient id="store-face" x1="0" y1=".2" x2=".8" y2=".9">
                    <stop stopColor="#4c80d8" />
                    <stop offset=".18" stopColor="#c6dfff" />
                    <stop offset=".28" stopColor="#f4faff" />
                    <stop offset=".64" stopColor="#6ea0f1" />
                    <stop offset="1" stopColor="#a6ceff" />
                </linearGradient>
                <g id="store">
                    <ellipse cy="3" rx="11.6" ry="25" fill="#385187" />
                    <ellipse rx="11.6" ry="25" fill="url(#store-face)" />
                    <ellipse rx="5.3" ry="12.8" fill="var(--canvas)" />
                </g>
            </defs>
            <g transform="translate(198 150) scale(1.38 1)">
                {Array.from({ length: count }, (_, i) => (
                    <g key={i} transform={`rotate(${360 * i / count}) translate(0 -119) scale(.77 1) rotate(12)`}>
                        <use href="#store" className="store-marker" style={{ "--marker": i } as CSSProperties} />
                    </g>
                ))}
            </g>
            <text x="194" y="189">{count}+</text>
            <text x="198" y="206" className="skill-unit">STORES</text>
        </>
    );
}

// Each year at Riddle adds one blade to the aperture.
function Years({ count }: { count: number }) {
    return (
        <>
            <defs>
                <linearGradient id="blade-face" x1=".1" y1=".15" x2=".25" y2="1">
                    <stop stopColor="#efffbb" />
                    <stop offset=".28" stopColor="var(--lime)" />
                    <stop offset=".76" stopColor="#afd92b" />
                    <stop offset="1" stopColor="#669015" />
                </linearGradient>
                <path
                    id="blade"
                    d="M-58 -58C-103 -109 -46 -145 -26 -147A149 149 0 0 1 62 -135Q-55 -127 -23 -78A82 82 0 0 0 -58 -58Z"
                    fill="url(#blade-face)"
                    stroke="var(--canvas)"
                    strokeWidth="3"
                />
            </defs>
            <g transform="translate(198 150)">
                {Array.from({ length: count }, (_, i) => (
                    <g key={i} transform={`rotate(${360 * i / count})`}><use href="#blade" className="year-blade" /></g>
                ))}
            </g>
            <text x="194" y="193">{count}</text>
            <text x="198" y="210" className="skill-unit">YEARS</text>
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
