/** The same ring in plan, in a stack, and in expansion. */
export function Capability({ index }: { index: number }) {
    const count = 25;
    return (
        <svg
            viewBox="0 0 240 154"
            className="capability-drawing"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
        >
            {Array.from({ length: count }, (_, i) => {
                const t = i / (count - 1);
                if (index === 0) {
                    return <ellipse pathLength="1" key={i} cx={120} cy={77} rx={82} ry={39} transform={`rotate(${t * 116 - 58} 120 77)`} />;
                }
                if (index === 1) {
                    return <ellipse pathLength="1" key={i} cx={77 + t * 86} cy={100 - t * 46} rx={53} ry={38} transform={`rotate(45 ${77 + t * 86} ${100 - t * 46})`} />;
                }
                return <ellipse pathLength="1" key={i} cx={42 + t * 107} cy={97 - t * 23} rx={16 + t * 44} ry={16 + t * 56} transform={`rotate(${t * 39} ${42 + t * 107} ${97 - t * 23})`} />;
            })}
        </svg>
    );
}
