import Image from "next/image";
import caster from "@/public/art/studio-caster.webp";
import ident from "@/public/art/studio-ident.webp";
import scenes from "@/public/art/studio-scenes.webp";

const left = "M-184 0a184 184 0 0 1 368 0";
const right = "M-151 0a151 151 0 0 1 302 0";
const bars = { pathLength: 72, strokeWidth: 26 };

// Two illustrated level meters share 72 divisions, half the flutes in the
// portrait. The program and result underneath are from GGWP Studio.
function StereoMeter() {
    return (
        <svg viewBox="-230 -230 460 230" className="broadcast-meter" aria-hidden="true" fill="none">
            <defs>
                <mask id="stereo-bars" stroke="white" strokeDasharray=".72 .28" strokeDashoffset="-.14">
                    <path d={left} {...bars} />
                    <path d={right} {...bars} />
                </mask>
            </defs>
            <path
                d="M-206 0a206 206 0 0 1 412 0" stroke="currentColor"
                pathLength="72" strokeWidth="6" strokeDasharray=".17 .83"
            />
            {[-24, -18, -12, -6, -3].map((level, i) => (
                <g key={level} transform={`rotate(${30 * i - 60})`}>
                    <path d="M0 -201v-12" stroke="currentColor" strokeWidth="2" />
                    <text y="-216" textAnchor="middle">{level}</text>
                </g>
            ))}
            <g mask="url(#stereo-bars)">
                <path d="M-167.5 0a167.5 167.5 0 0 1 335 0" stroke="#32343c" strokeWidth="64" />
                <g className="meter-signal" stroke="currentColor">
                    <path d={left} {...bars} strokeDasharray="55 144" />
                    <path d={right} {...bars} strokeDasharray="61 144" stroke="#ffb220" />
                    <path d={right} {...bars} strokeDasharray="54 144" />
                </g>
            </g>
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
                    <Image
                        className="broadcast-caster"
                        src={caster}
                        alt="GGWP Studio’s virtual commentator framed by illustrated audio meters"
                        unoptimized
                    />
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
