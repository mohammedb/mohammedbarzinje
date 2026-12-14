"use client";

import { Plus } from "lucide-react";
import { useId } from "react";
import { Reveal } from "@/components/ui/reveal";
import { useDisclosure } from "@/components/ui/sections/use-disclosure";
import { faqs, profile } from "@/lib/profile";

// Link the two contact details without replacing the answer used in FAQPage.
function Answer({ text }: { text: string }) {
    return text.split(/(\S+@\S+|LinkedIn)/).map((part, i) => {
        if (part === profile.email) return <a key={i} href={`mailto:${part}`}>{part}</a>;
        if (part === "LinkedIn") return <a key={i} href={profile.linkedin} target="_blank" rel="noopener noreferrer">{part}</a>;
        return part;
    });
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
        <section id="faq" aria-labelledby="faq-title" className="questions wrap">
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
