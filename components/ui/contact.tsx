"use client";

import { ArrowDown, ArrowUpRight, Copy } from "lucide-react";
import { useRef } from "react";
import { ConfigSwitch } from "@/components/ui/config-switch";
import { SummaryActions } from "@/components/ui/footer/summary-actions";
import { Reveal } from "@/components/ui/reveal";
import { copyText, toast } from "@/components/ui/toast";
import { CONFIGS } from "@/lib/config";
import { configurations, profile } from "@/lib/profile";

const [mailbox, domain] = profile.email.split("@");

export function Contact() {
    const email = useRef<HTMLSpanElement>(null);

    const copyEmail = () => copyText(profile.email, "Email copied", () => {
        if (email.current) window.getSelection()?.selectAllChildren(email.current);
        toast("Email selected. Use Copy.", false);
    });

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
                    <div className="contact-direct">
                        <p className="intro">
                            Open to Senior PM, <span>Product Lead</span> and <span>AI product</span> roles. Based in {profile.location}, working with teams across Europe.
                        </p>
                        <div className="contact-actions">
                            <a href={`mailto:${profile.email}`} className="btn btn-dark">
                                Email me <ArrowUpRight aria-hidden="true" />
                            </a>
                            <a href={profile.cv} download={profile.cvFileName} className="text-link">
                                Download CV <ArrowDown aria-hidden="true" />
                            </a>
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
                                LinkedIn <ArrowUpRight aria-hidden="true" />
                            </a>
                        </div>
                        <button
                            type="button"
                            className="text-link copy-email"
                            onClick={copyEmail}
                            aria-label={`Copy email, ${profile.email}`}
                            title="Copy email"
                        >
                            <span ref={email}>{mailbox}@<wbr />{domain}</span> <Copy aria-hidden="true" />
                        </button>
                    </div>
                    <div className="summary">
                        <h3 id="summary-label" className="label">Summary for the hiring manager</h3>
                        <ConfigSwitch labelledBy="summary-label" size="sm" />
                        <div className="stack">
                            {CONFIGS.map((id) => (
                                <div key={id} className="variant" data-variant={id}>
                                    <p className="subhead">{configurations[id].role}</p>
                                    <p>{configurations[id].summary}</p>
                                </div>
                            ))}
                        </div>
                        <SummaryActions />
                    </div>
                    <svg className="contact-dial" viewBox="0 0 720 137" fill="none" aria-hidden="true">
                        {/* A 120-division scale, with one long mark every four divisions. */}
                        <g transform="translate(360 360)" stroke="currentColor">
                            <circle r="342" pathLength="120" strokeWidth="15" strokeDasharray=".082 .918" strokeDashoffset=".041" />
                            <circle r="347" pathLength="30" strokeWidth="25" strokeDasharray=".033 .967" strokeDashoffset=".0165" />
                            <circle r="272" pathLength="120" strokeWidth="104" strokeDasharray=".51 .49" strokeDashoffset=".255" />
                        </g>
                        <g className="contact-print">
                            <path d="M348 0h24l-12 360Z" fill="currentColor" stroke="var(--accent)" strokeWidth="5" />
                            <circle cx="360" cy="14" r="4.6" fill="var(--accent)" />
                        </g>
                    </svg>
                </div>
            </div>
        </section>
    );
}
