import type { CSSProperties, ReactNode } from "react";
import type { capabilities } from "@/lib/profile";

type Skill = (typeof capabilities)[number];

function steps(count: number, draw: (index: number) => ReactNode) {
    return Array.from({ length: count }, (_, index) => (
        <g className="print-step" key={index} style={{ "--step": index } as CSSProperties}>
            {draw(index)}
        </g>
    ));
}

// Each leaf is a week. Seven cuts in its lower edge mark the days.
function Weeks({ count }: { count: number }) {
    const pitch = 368 / count;
    return steps(count, (index) => (
        <g transform={`translate(${index * pitch})`}>
            <path d="M0 0A84 84 0 0 1 84 84V108H0Z" />
            <path className="day-cuts" d="M0 108H84" stroke="var(--evidence)" strokeWidth="58" pathLength="7" strokeDasharray=".25 .75" strokeDashoffset="-.375" />
        </g>
    ));
}

// Ten punched tags per row. They turn upright into shopfronts on focus.
// Thirty is a lower bound, so the plus stays with the printed figure.
function Stores({ count }: { count: number }) {
    return steps(count, (index) => {
        const col = index % 10;
        const row = Math.floor(index / 10);
        return (
            <g transform={`translate(${18 + col * 36} ${18 + row * 36})`}>
                <g className="store-tag">
                    <path d="M-11 16V-5L0-16 11-5V16Z" />
                    <circle cy="-5" r="4" fill="var(--evidence)" />
                </g>
            </g>
        );
    });
}

// Ten leaves of a quarter turn. The tips have the same drilled end as
// the hand that travels through the ten years in the career section.
function Years({ count }: { count: number }) {
    return (
        <g transform="translate(180 255)">
            {steps(count, (index) => (
                <g
                    className="year-blade"
                    style={{
                        "--angle": `${(index + .5) * 90 / count - 45}deg`,
                        "--slot": `${(index + .5) * 360 / count - 180}px`,
                    } as CSSProperties}
                >
                    <path d="M0 0L-17.8 -254.38A255 255 0 0 1 17.8 -254.38Z" />
                    <circle cy="-236" r="5" fill="var(--evidence)" />
                </g>
            ))}
        </g>
    );
}

const prints = {
    product: { Drawing: Weeks, unit: "Weeks" },
    growth: { Drawing: Stores, unit: "Stores" },
    leadership: { Drawing: Years, unit: "Years" },
};

export function Capability({ group }: { group: Skill }) {
    const { Drawing, unit } = prints[group.key];
    return (
        <span className="capability-drawing" role="img" aria-label={group.evidence}>
            {group.key === "product" && <span className="skill-within label">Within</span>}
            <span className="skill-number">{group.count}{group.key === "growth" && <span>+</span>}</span>
            <span className="skill-unit label">{unit}</span>
            <svg viewBox="0 0 360 108" fill="currentColor" aria-hidden="true">
                <Drawing count={group.count} />
            </svg>
        </span>
    );
}
