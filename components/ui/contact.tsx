"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { copyText } from "@/components/ui/toast";
import { CONFIGS, type ConfigId } from "@/lib/config";
import { configurations, profile } from "@/lib/profile";

const [mailbox, domain] = profile.email.split("@");

// Eight reflections around the 144 flutes of the portrait dial. The
// inside bevel catches the light where the face is in shadow.
const widths = [60, 56, 50, 40, 32, 24, 18, 14, 12, 12, 12, 14, 18, 24, 32, 40, 50, 56];

function engraving(bands: number[]) {
    // Keep the centers on a 100-unit pitch as the ink changes width.
    const strokeDasharray = bands.map((width, i) => {
        const next = bands[(i + 1) % bands.length];
        return `${width} ${100 - (width + next) / 2}`;
    }).join(" ");
    return { pathLength: 14400, strokeDasharray, strokeDashoffset: bands[0] / 2 };
}

const face = engraving(widths);
const bevel = engraving(widths.map((width) => 80 - width));
// Leave the three divisions centered on noon open for the role markers.
const scale = ".028 .972 ".repeat(20) + ".028 3.972";

function Invitation({ active }: { active: ConfigId }) {
    const role = (id: ConfigId) => {
        const label = configurations[id].label;
        return id === active ? <strong>{label}</strong> : label;
    };

    return (
        <p className="variant" data-variant={active}>
            Open to <span>{role("pm")},</span> <span>{role("lead")}</span> and <span>{role("ai")}</span> roles. Based in <span className="contact-place">{profile.location},</span> working with teams across Europe.
        </p>
    );
}

export function Contact() {
    return (
        <section id="contact" aria-labelledby="contact-title" className="highlighter contact">
            <div className="wrap">
                <div className="contact-head">
                    <p className="folio"><span aria-hidden="true">06</span>Contact</p>
                    <p className="label contact-availability">Available at short notice</p>
                </div>
                <Reveal>
                    <h2 id="contact-title">Let’s <em>ship</em> <span>the next one.</span></h2>
                </Reveal>
                <div className="columns contact-body">
                    <div className="stack intro">
                        {CONFIGS.map((id) => <Invitation key={id} active={id} />)}
                    </div>
                    <div className="contact-direct">
                        <div className="contact-actions">
                            <a href={`mailto:${profile.email}`} className="btn btn-dark">
                                Email me <ArrowUpRight aria-hidden="true" />
                            </a>
                        </div>
                        <button
                            type="button"
                            className="text-link copy-email"
                            onClick={(event) => {
                                // Safari can leave focus on the previous button after a tap.
                                // Anchor feedback and the manual-copy field to this address.
                                event.currentTarget.focus({ preventScroll: true });
                                void copyText(profile.email, "Email copied");
                            }}
                            aria-label={`Copy email, ${profile.email}`}
                            title="Copy email"
                        >
                            <span>{mailbox}@<wbr />{domain}</span> <Copy aria-hidden="true" />
                        </button>
                    </div>
                    <svg className="contact-dial" viewBox="0 0 720 312" fill="none" aria-hidden="true">
                        {/* Four minor ticks and one index per division, as on the cover. */}
                        <g transform="translate(360 360)" stroke="currentColor">
                            <circle r="342" pathLength="120" strokeWidth="15" strokeDasharray=".082 .918 .082 .918 .082 .918 .082 1.918" strokeDashoffset="-.959" />
                            <circle r="347" pathLength="24" strokeWidth="25" strokeDasharray={scale} strokeDashoffset="4.014" />
                            <circle className="contact-flutes" r="261" strokeWidth="130" {...face} />
                            <circle className="contact-flutes" r="185" strokeWidth="16" {...bevel} />
                            {/* Keep the uninked part of the scale readable ahead of the hand. */}
                            <circle r="261" pathLength="144" strokeWidth="130" strokeDasharray=".065 .935" strokeDashoffset=".0325" />
                            <circle r="185" pathLength="144" strokeWidth="16" strokeDasharray=".14 .86" strokeDashoffset=".07" />
                            <circle r="169" />
                            {CONFIGS.map((id, i) => (
                                <g key={id} transform={`rotate(${(i - 1) * 15})`}>
                                    <circle cy="-346" r="4.6" strokeWidth="1.7" />
                                </g>
                            ))}
                        </g>
                        <g className="contact-print">
                            <path d="M348 0h24l-12 360Z" fill="currentColor" stroke="var(--accent)" strokeWidth="11" paintOrder="stroke" />
                            <circle cx="360" cy="14" r="4.6" fill="var(--accent)" />
                        </g>
                    </svg>
                </div>
            </div>
        </section>
    );
}
