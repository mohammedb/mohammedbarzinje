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
    let fine = "";
    for (let step = -6; step <= 6; step++) {
        if (step === 0 || (step === -6 && index > 0)) continue;
        fine += tick(step, step % 3 === 0 ? 32 : 17);
    }
    return { fine, major: tick(0, 56), position: (center - x(offset)) / width * 100 };
}

const sectors = Array.from({ length: 6 }, (_, i) => sector(i));

export function ChapterScale({ index }: { index: number }) {
    const { fine, major, position } = sectors[index];
    return (
        <span className="chapter-scale" aria-hidden="true">
            <span className="label" style={{ right: `${100 - position}%` }}>0{index + 1}</span>
            <svg viewBox={`0 0 ${width} 100`} fill="none" stroke="currentColor">
                <path d={fine} />
                <path d={major} className="chapter-tick" />
            </svg>
        </span>
    );
}
