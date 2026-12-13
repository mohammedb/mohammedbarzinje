/** Draw the same dial assembled, expanding along its axis, then in three layers. */
function Ring({ x = 0, y = 0, rx, ry = rx, solid = false }: {
    x?: number;
    y?: number;
    rx: number;
    ry?: number;
    solid?: boolean;
}) {
    return <ellipse pathLength="1" cx={x} cy={y} rx={rx} ry={ry} fill={solid ? "var(--canvas)" : "none"} />;
}

// Use a single path for the 24 major and 24 minor graduations.
const marks = Array.from({ length: 48 }, (_, i) => {
    const angle = i * Math.PI / 24;
    const point = (r: number) => `${(Math.sin(angle) * r).toFixed(1)} ${(Math.cos(angle) * r).toFixed(1)}`;
    return `M${point(i % 2 ? 67 : 58)}L${point(76)}`;
}).join("");

function Assembly() {
    return (
        <g transform="translate(100 71) rotate(-22)">
            {[12, 8, 4, 0].map((y) => <Ring key={y} y={y} rx={82} ry={61} solid />)}
            <g transform="scale(1 .744)">
                <path d={marks} />
                <Ring rx={52} />
                {Array.from({ length: 9 }, (_, i) => (
                    <g key={i} transform={`rotate(${20 * i})`}><Ring rx={45} ry={23} /></g>
                ))}
                <Ring rx={14} />
            </g>
        </g>
    );
}

function Expansion() {
    return (
        <g transform="translate(109 84) rotate(-21)">
            {Array.from({ length: 12 }, (_, i) => (
                <Ring key={i} x={-82 + 9.5 * i} rx={12 + 2.8 * i} ry={17 + 4 * i} />
            ))}
            <g transform="translate(32 0) scale(.57 .82)">
                <Ring rx={81} solid />
                <path d={marks} />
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
                    {[5.4, 2.7, 0].map((offset) => <Ring key={offset} y={offset - 5.4} rx={80} ry={22.6} solid />)}
                    <Ring y={-5.4} rx={52} ry={14.7} />
                </g>
            ))}
            <path d={marks} transform="translate(0 -50.4) scale(1 .283)" />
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
