"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { copyText } from "@/components/ui/toast";
import { profile } from "@/lib/profile";

const [mailbox, domain] = profile.email.split("@");

// Eight bands of light across the 144 flutes of the portrait dial. Every
// flute has a 100-unit pitch. Split the space between neighboring edges
// evenly so the centers stay registered with the scale as the ink changes.
const widths = [80, 80, 78, 74, 66, 54, 42, 34, 30, 28, 30, 34, 42, 54, 66, 74, 78, 80];
const flutes = widths.map((width, i) => {
    const next = widths[(i + 1) % widths.length];
    return `${width} ${100 - (width + next) / 2}`;
}).join(" ");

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
                    <p className="intro">
                        Open to <span>Senior PM,</span> <span>Product Lead</span> and <span>AI product</span> roles. Based in <span className="contact-place">{profile.location},</span> working with teams across Europe.
                    </p>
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
                        {/* Five ticks and six flutes per division, as on the cover. */}
                        <g transform="translate(360 360)" stroke="currentColor">
                            <circle r="342" pathLength="120" strokeWidth="15" strokeDasharray=".082 .918" strokeDashoffset=".041" />
                            <circle r="347" pathLength="24" strokeWidth="25" strokeDasharray=".028 .972" strokeDashoffset=".014" />
                            <circle className="contact-flutes" r="244" pathLength="14400" strokeWidth="164" strokeDasharray={flutes} strokeDashoffset={widths[0] / 2} />
                            <circle r="154" strokeWidth="1" />
                        </g>
                        <g className="contact-print">
                            <path d="M348 0h24l-12 360Z" fill="currentColor" stroke="var(--accent)" strokeWidth="5" paintOrder="stroke" />
                            <circle cx="360" cy="14" r="4.6" fill="var(--accent)" />
                        </g>
                    </svg>
                </div>
            </div>
        </section>
    );
}
