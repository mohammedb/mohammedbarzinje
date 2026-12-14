"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useId } from "react";
import { Reveal } from "@/components/ui/reveal";
import { useDisclosure } from "@/components/ui/sections/use-disclosure";
import { faqs, profile } from "@/lib/profile";

// Keep the complete FAQPage sentence in reading order. Touch layouts
// present its two links together, below the answer.
function Answer({ text }: { text: string }) {
    const [lead, email, join, network, end] = text.split(/(\S+@\S+|LinkedIn)/);
    if (email !== profile.email || network !== "LinkedIn") return text;

    const start = lead.lastIndexOf(". ") + 1;
    const [mailbox, domain] = email.split("@");
    return (
        <>
            {lead.slice(0, start)}
            <span className="answer-links">
                <span>{lead.slice(start)}</span>
                <a href={`mailto:${email}`}><span>{mailbox}@<wbr />{domain}</span></a>
                <span>{join}</span>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    {network}<ArrowUpRight aria-hidden="true" />
                </a>
                <span>{end}</span>
            </span>
        </>
    );
}

// Each answer opens in place. Closing a previous answer above the viewport
// would pull the question the reader just chose behind the fixed header.
function Question({ question, answer, initialOpen }: (typeof faqs)[number] & { initialOpen: boolean }) {
    const { open, toggle } = useDisclosure(initialOpen);
    const baseId = useId();
    const panelId = `${baseId}-panel`;
    const buttonId = `${baseId}-button`;
    return (
        <li className="columns">
            <h3>
                <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={toggle}
                    className="disclosure"
                >
                    <span>{question}</span>
                    <Plus aria-hidden="true" />
                </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="panel" inert={!open}>
                <div><p><Answer text={answer} /></p></div>
            </div>
        </li>
    );
}

export function Faq() {
    return (
        <section id="faq" aria-labelledby="faq-title" className="questions wrap columns">
            <Reveal className="spec-head question-intro columns">
                <h2 id="faq-title" className="chapter-title">Questions <span>recruiters ask.</span></h2>
                <p>Straight answers, so the first call can skip the basics.</p>
                <p className="folio"><span aria-hidden="true">05</span>FAQ</p>
            </Reveal>
            <Reveal className="answers">
                <ul>
                    {faqs.map((faq, index) => (
                        <Question key={faq.question} {...faq} initialOpen={index === 0} />
                    ))}
                </ul>
            </Reveal>
        </section>
    );
}
