// Each link owns one sector. The row height sets the major tick spacing
// so the chapter number, tick and touch target always line up.
const radius = 400;
const center = 442;
const width = 200;

function sector(index: number) {
    const offset = (index - 2.5) * 100;
    const x = (y: number) => Math.sqrt(radius ** 2 - y ** 2);
    const tick = (step: number, length: number) => {
        const y = offset + step * 100 / 12;
        const point = (r: number) =>
            `${(center - x(y) * r).toFixed(2)} ${(50 + y * r - offset).toFixed(2)}`;
        return `M${point(1)}L${point(1 - length / radius)}`;
    };
    // Match the twelve divisions between major marks on the career dial.
    let fine = "";
    let divisions = "";
    for (let step = -6; step <= 6; step++) {
        if (step === 0 || (step === -6 && index > 0)) continue;
        if (step % 2) fine += tick(step, 19);
        else divisions += tick(step, 32);
    }
    const start = center - x(offset);
    const angle = -Math.asin(offset / radius) * 180 / Math.PI;
    return { fine, divisions, start, angle };
}

const sectors = Array.from({ length: 6 }, (_, i) => sector(i));

export function ChapterScale({ index, current }: { index: number; current: boolean }) {
    const { fine, divisions, start, angle } = sectors[index];
    return (
        <span className="chapter-scale" aria-hidden="true">
            <span className="label" style={{ right: `${100 - start / width * 100}%` }}>0{index + 1}</span>
            <svg viewBox={`0 0 ${width} 100`} fill="none" stroke="currentColor">
                <path d={fine} className="chapter-fine" />
                <path d={divisions} />
                <g transform={`translate(${start} 50) rotate(${angle})`}>
                    {current ? (
                        <path
                            className="chapter-hand"
                            d="M-3 -6H47L61 0 47 6H-3Z M10 -2.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5Z"
                            fillRule="evenodd"
                        />
                    ) : (
                        <>
                            <path d="M0 0H56" className="chapter-tick" />
                            <circle r="6.5" className="chapter-ring" />
                        </>
                    )}
                </g>
            </svg>
        </span>
    );
}
