import Image from "next/image";
import { useId } from "react";
import caster from "@/public/art/studio-caster.webp";
import ident from "@/public/art/studio-ident.webp";
import scenes from "@/public/art/studio-scenes.webp";

// Each channel has 72 bars. End the inner rows early to clear the headset.
const divisions = 24;
const outerSweep = 57;
const quarter = outerSweep / 4;
const amberStart = 17;
// A full row starts just below the 62-unit entrance offset in motion.css.
const range = 60;

function arc(radius: number, degrees: number) {
    const angle = degrees * Math.PI / 180;
    const x = (-radius * Math.cos(angle)).toFixed(2);
    const y = (-radius * Math.sin(angle)).toFixed(2);
    return `M-${radius} 0A${radius} ${radius} 0 0 1 ${x} ${y}`;
}

const scale = arc(206, outerSweep);
const tracks = [
    { radius: 189, sweep: outerSweep, levels: [21, 23] },
    { radius: 166, sweep: 52, levels: [16, 20] },
    { radius: 143, sweep: 47, levels: [19, 15] },
].map(({ radius, sweep, levels }) => ({
    path: arc(radius, sweep),
    threshold: sweep * amberStart / divisions,
    levels,
}));

function StereoMeter() {
    const bars = useId();
    return (
        <svg viewBox="-230 -230 460 230" className="broadcast-meter" aria-hidden="true" fill="none">
            <defs>
                <mask id={bars} stroke="white" strokeWidth="18" strokeDasharray=".72 .28" strokeDashoffset="-.14">
                    {tracks.map(({ path }) => <path key={path} d={path} pathLength={divisions} />)}
                </mask>
                {/* Keep the amber boundary between bars as the level rises. */}
                {tracks.map(({ threshold }, i) => (
                    <linearGradient
                        key={i} id={`${bars}-row-${i}`} gradientUnits="userSpaceOnUse"
                        x1="0" x2="0" y1="0" y2="-1" gradientTransform={`rotate(${threshold})`}
                    >
                        <stop stopColor="currentColor" />
                        <stop offset="1" stopColor="#ffb220" />
                    </linearGradient>
                ))}
            </defs>
            {[-1, 1].map((side, channel) => (
                <g key={side}>
                    {[-24, -12, -6].map((level, i) => (
                        <g key={level} transform={`rotate(${side * (90 - quarter * (i + 1))})`}>
                            <path d="M0 -201v-11" stroke="currentColor" strokeWidth="2" />
                            <text y="-216" textAnchor="middle">{level}</text>
                        </g>
                    ))}
                    <g transform={`scale(${-side} 1)`}>
                        <path d={scale} stroke="currentColor" pathLength={divisions} strokeWidth="6" strokeDasharray=".2 .8" />
                        <g mask={`url(#${bars})`}>
                            <path d={tracks[0].path} stroke="#32343c" strokeWidth="116" />
                            <g className="meter-signal" strokeWidth="20">
                                {tracks.map(({ path, levels }, i) => (
                                    <path
                                        key={path} d={path} stroke={`url(#${bars}-row-${i})`}
                                        pathLength={range} strokeDasharray={`${levels[channel] * range / divisions} ${2 * range}`}
                                    />
                                ))}
                            </g>
                        </g>
                    </g>
                </g>
            ))}
        </svg>
    );
}

export function Broadcast() {
    return (
        <div className="broadcast-scene">
            <Image
                className="broadcast-controls"
                src={scenes}
                alt="GGWP Studio scene controls with the studio on air"
                unoptimized
            />
            <div className="broadcast-program">
                <div className="broadcast-preview">
                    <StereoMeter />
                    <div className="broadcast-caster">
                        <Image
                            src={caster}
                            alt="GGWP Studio’s virtual commentator framed by illustrated audio meters"
                            unoptimized
                        />
                    </div>
                    <Image className="broadcast-ident" src={ident} alt="" unoptimized />
                    <span className="broadcast-live" aria-hidden="true">Demo</span>
                </div>
                <Image
                    className="broadcast-score"
                    src="/art/studio-score.svg"
                    alt="GGWP demo score showing FJG and NLE tied 1-1"
                    width={380}
                    height={84}
                    unoptimized
                />
            </div>
        </div>
    );
}
