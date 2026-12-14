/** Draw the same dial assembled, expanding along its axis, then in three layers. */
function Ring({ x = 0, y = 0, rx, ry = rx, solid = false, minor = false }: {
    x?: number;
    y?: number;
    rx: number;
    ry?: number;
    solid?: boolean;
    minor?: boolean;
}) {
    return <ellipse className={minor ? "minor" : undefined} pathLength="1" cx={x} cy={y} rx={rx} ry={ry} fill={solid ? "var(--canvas)" : "none"} />;
}

// Build the index in three passes so small drawings can keep 12 or 24 marks.
function ticks(count: number, radius: number) {
    return Array.from({ length: count }, (_, i) => {
        const angle = i * 2 * Math.PI / count;
        const point = (r: number) => `${(Math.sin(angle) * r).toFixed(1)} ${(Math.cos(angle) * r).toFixed(1)}`;
        return `M${point(radius)}L${point(76)}`;
    }).join("");
}

const majorTicks = ticks(12, 58);
const minorTicks = ticks(24, 67);

function Index() {
    return (
        <>
            <path d={majorTicks} />
            <path d={majorTicks} transform="rotate(15)" className="half-step" />
            <path d={minorTicks} transform="rotate(7.5)" className="minor" />
        </>
    );
}

function Assembly() {
    return (
        <g transform="translate(100 71) rotate(-22)">
            {[12, 8, 4, 0].map((y) => <Ring key={y} y={y} rx={82} ry={61} solid minor={y === 8 || y === 4} />)}
            <g transform="scale(1 .744)">
                <Index />
                <Ring rx={52} />
                {Array.from({ length: 8 }, (_, i) => (
                    <g key={i} transform={`rotate(${22.5 * i})`}><Ring rx={44} ry={23} minor={i % 2 === 1} /></g>
                ))}
                <Ring rx={14} />
            </g>
        </g>
    );
}

function Expansion() {
    return (
        <g transform="translate(109 84) rotate(-21)">
            {Array.from({ length: 11 }, (_, i) => (
                <Ring key={i} x={-82 + 10.4 * i} rx={12 + 3.1 * i} ry={17 + 4.4 * i} minor={i % 2 === 1} />
            ))}
            <g transform="translate(32 0) scale(.57 .82)">
                <Ring rx={81} solid />
                <Index />
                <Ring rx={51} />
            </g>
        </g>
    );
}

function Layers() {
    return (
        <g transform="translate(103 80) rotate(-8)">
            <path d="M-80 -50V45M80 -50V45" strokeDasharray="2 5" />
            {[45, 0, -45].map((y) => (
                <g key={y} className="ring-layer" transform={`translate(0 ${y})`}>
                    {[1.8, -1.8, -5.4].map((offset) => (
                        <Ring key={offset} y={offset} rx={80} ry={22.6} solid minor={offset === -1.8} />
                    ))}
                    <Ring y={-5.4} rx={52} ry={14.7} />
                </g>
            ))}
            <g transform="translate(0 -50.4) scale(1 .283)"><Index /></g>
        </g>
    );
}

export function Capability({ index }: { index: number }) {
    return (
        <svg viewBox="0 0 240 154" className="capability-drawing" fill="none" stroke="currentColor" aria-hidden="true">
            {index === 0 ? <Assembly /> : index === 1 ? <Expansion /> : <Layers />}
        </svg>
    );
}
