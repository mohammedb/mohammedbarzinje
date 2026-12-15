import { ArrowDown } from "lucide-react";
import { useId, type CSSProperties } from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { Reveal } from "@/components/ui/reveal";
import { firstYear, lastYear, releaseYears, yearCount } from "@/components/ui/sections/career-dial";
import { CONFIGS } from "@/lib/config";
import { releases } from "@/lib/profile";

const featured = CONFIGS.map((id) => {
    const entry = releases.find((release) => release.featuredFor === id)!;
    return { id, entry, ...releaseYears(entry) };
});

// Each year has four marks. Project the ends of each hand through half
// a turn. Straightening them exposes the same years as the reading dial.
const quarters = 4;
const pitch = 16;
const width = yearCount * quarters * pitch;
const [beforeMark, afterMark] = String(firstYear).split("0");
const years = Array.from({ length: yearCount }, (_, i) => {
    const year = firstYear + i;
    const roles = featured.filter(({ start, end }) => year >= start && year <= end);
    const hands = Array.from({ length: quarters }, (_, q) => {
        const index = i * quarters + q;
        const t = index / (yearCount * quarters - 1);
        const turn = Math.PI * (1.2 * t - .08);
        const dx = 54 * Math.sin(turn);
        const dy = 124 * Math.cos(turn);
        // Keep every point facing the date scale. Taking the acute
        // angle lets both sides unfold without flattening the marks.
        const angle = -Math.atan(dx / dy) * 180 / Math.PI;
        const reach = Math.hypot(dx, dy) / 124;
        return {
            x: (index + .5) * pitch,
            style: {
                "--tilt": `${angle.toFixed(2)}deg`,
                "--reach": reach.toFixed(4),
                "--inset": `${(12 - 31 * t).toFixed(2)}px`,
                "--order": index,
            } as CSSProperties,
        };
    });
    return { year, hands, roles: roles.map(({ id }) => id).join(" ") };
});

function CareerRibbon() {
    const hand = useId();
    return (
        <Reveal className="career-ribbon">
            <svg className="ribbon-print" viewBox={`0 0 ${width} 268`} aria-hidden="true">
                <defs>
                    <path id={hand} fillRule="evenodd" paintOrder="stroke"
                        d="M-5.6 -124H5.6V117L0 124 -5.6 117Z M-2 -117a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z" />
                </defs>
                {years.map(({ year, roles, hands }) => (
                    <g key={year} data-years={roles}>
                        {hands.map(({ x, style }) => (
                            <g key={x} transform={`translate(${x} 134)`}>
                                <use href={`#${hand}`} style={style} />
                            </g>
                        ))}
                    </g>
                ))}
            </svg>
            <span className="ribbon-scale label" aria-hidden="true">
                {years.map(({ year }) => <span key={year}>{year === lastYear ? "Now" : year}</span>)}
            </span>
            {featured.map(({ id, entry }) => (
                <a key={id} className="variant ribbon-link" data-variant={id} href={`#${entry.id}`}>
                    <span className="ribbon-credit">
                        {entry.org}
                        <span className="date">{entry.period ?? "Now"}</span>
                        <ArrowDown aria-hidden="true" />
                    </span>
                </a>
            ))}
        </Reveal>
    );
}

export function CareerOpening() {
    return (
        <div className="wrap columns career-opening">
            <p className="folio"><span aria-hidden="true">03</span>Changelog</p>
            <h2 id="experience-title" className="chapter-title">
                Every release since{" "}
                <span className="start-year">
                    {beforeMark}<span>0</span>{afterMark}.<BrandMark />
                </span>
            </h2>
            <p className="note">Roles, launches and founder seats, newest first.</p>
            <CareerRibbon />
        </div>
    );
}
