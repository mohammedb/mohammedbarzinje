"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/lib/profile";

export function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const baseId = useId();

    return (
        <section id="faq" aria-labelledby="faq-title" className="questions wrap columns">
            <Reveal className="question-intro">
                <p className="folio"><span aria-hidden="true">05</span>FAQ</p>
                <h2 id="faq-title" className="chapter-title">Questions recruiters ask.</h2>
                <p className="note">Straight answers, so the first call can skip the basics.</p>
            </Reveal>
            <Reveal className="answers">
                <ul>
                    {faqs.map((faq, index) => {
                        const open = openIndex === index;
                        const panelId = `${baseId}-panel-${index}`;
                        const buttonId = `${baseId}-button-${index}`;
                        return (
                            <li key={faq.question}>
                                <h3>
                                    <button
                                        type="button"
                                        id={buttonId}
                                        aria-expanded={open}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(open ? null : index)}
                                        className="disclosure"
                                    >
                                        <span>{faq.question}</span>
                                        <Plus aria-hidden="true" />
                                    </button>
                                </h3>
                                <div id={panelId} role="region" aria-labelledby={buttonId} className="panel" inert={!open}>
                                    <div><p>{faq.answer}</p></div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </section>
    );
}
