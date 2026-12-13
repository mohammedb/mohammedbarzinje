"use client";

import { ArrowDown, ArrowUpRight, Copy } from "lucide-react";
import { ConfigSwitch } from "@/components/ui/config-switch";
import { SummaryActions } from "@/components/ui/footer/summary-actions";
import { Reveal } from "@/components/ui/reveal";
import { copyText } from "@/components/ui/toast";
import { CONFIGS } from "@/lib/config";
import { configurations, profile } from "@/lib/profile";

const [mailbox, domain] = profile.email.split("@");

export function Contact() {
    return (
        <section id="contact" aria-labelledby="contact-title" className="highlighter contact">
            <div className="wrap">
                <div className="contact-head">
                    <p className="folio"><span aria-hidden="true">06</span>Contact</p>
                    <p className="label">Available at short notice</p>
                </div>
                <Reveal>
                    <h2 id="contact-title">Let&apos;s <em>ship</em> <span>the next one.</span></h2>
                </Reveal>
                <div className="columns contact-body">
                    <div className="contact-direct">
                        <p className="intro">
                            Open to Senior PM, Product Lead and AI product roles. Based in Sarpsborg, Norway, working with teams across Europe.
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
                            onClick={() => copyText(profile.email, "Email copied")}
                            aria-label={`Copy email, ${profile.email}`}
                            title="Copy email"
                        >
                            <span>{mailbox}@<wbr />{domain}</span> <Copy aria-hidden="true" />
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
                </div>
            </div>
            <div className="contact-print" aria-hidden="true" />
        </section>
    );
}
