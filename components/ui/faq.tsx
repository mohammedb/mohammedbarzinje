"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { Reveal } from "@/components/ui/reveal";
import { useDisclosure } from "@/components/ui/sections/use-disclosure";
import { faqs, profile } from "@/lib/profile";

// Keep the complete FAQPage sentence in reading order. Present the two
// contact links together, below the answer.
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

// CSS decides whether the columns fit, including at enlarged text sizes.
// Subscribe to the rendered index so the controls and roles switch with it.
function hasIndex() {
    return Boolean(document.getElementById("faq-topics")?.offsetWidth);
}

function subscribe(notify: () => void) {
    const index = document.getElementById("faq-topics");
    if (!index) return () => {};
    // Changing from tabs to disclosures resizes the document. Finish
    // measuring it before React changes the answer layout on rotation.
    let frame = 0;
    const observer = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(notify);
    });
    observer.observe(index);
    return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
    };
}

function TopicIndex({ active, select }: { active: number; select: (index: number) => void }) {
    // WebKit can keep pointer focus styling when arrow keys take over a tab.
    const [keyboard, setKeyboard] = useState(false);

    function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        const last = faqs.length - 1;
        const keys: Record<string, number> = {
            ArrowUp: index === 0 ? last : index - 1,
            ArrowDown: index === last ? 0 : index + 1,
            Home: 0,
            End: last,
        };
        const next = keys[event.key];
        if (next === undefined) return;
        event.preventDefault();
        setKeyboard(true);
        select(next);
        document.getElementById(`topic-${next}`)?.focus();
    }

    return (
        <div
            id="faq-topics"
            className="topic-index"
            role="tablist"
            aria-labelledby="faq-title"
            aria-orientation="vertical"
            data-keyboard={keyboard}
            onPointerDown={() => setKeyboard(false)}
            onClick={(event) => event.currentTarget.scrollIntoView({ block: "nearest" })}
            onFocus={(event) => {
                // Tabbing from Specs may expose the first topic alone.
                // The index and answer always share a row.
                if (keyboard || event.target.matches(":focus-visible")) {
                    event.currentTarget.scrollIntoView({ block: "nearest", behavior: "instant" });
                }
            }}
        >
            <span
                className="topic-hand"
                aria-hidden="true"
                style={{ "--topics": faqs.length, "--topic": active } as CSSProperties}
            />
            {faqs.map(({ topic }, index) => (
                <button
                    key={topic}
                    type="button"
                    role="tab"
                    id={`topic-${index}`}
                    aria-selected={index === active}
                    aria-controls={`answer-${index}`}
                    tabIndex={index === active ? 0 : -1}
                    onClick={() => select(index)}
                    onKeyDown={(event) => move(event, index)}
                >
                    <span className="topic-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {topic}
                </button>
            ))}
        </div>
    );
}

type DisclosureProps = {
    index: number;
    selected: boolean;
    select: (index: number) => void;
};

function Disclosure({ index, selected, select }: DisclosureProps) {
    const { open, toggle } = useDisclosure(selected);
    const { question, answer } = faqs[index];
    const bodyId = `answer-${index}-body`;
    const buttonId = `question-${index}`;
    return (
        <>
            <h3>
                <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={bodyId}
                    onClick={(event) => {
                        if (!open) select(index);
                        toggle(event);
                    }}
                    className="disclosure"
                >
                    <span>{question}</span>
                    <Plus aria-hidden="true" />
                </button>
            </h3>
            <div id={bodyId} role="region" aria-labelledby={buttonId} className="panel" inert={!open}>
                <div><p><Answer text={answer} /></p></div>
            </div>
        </>
    );
}

export function Faq() {
    const [active, select] = useState(0);
    const indexed = useSyncExternalStore(subscribe, hasIndex, () => false);
    return (
        <section id="faq" aria-labelledby="faq-title" className="questions wrap columns">
            <Reveal className="spec-head question-intro columns">
                <p className="folio"><span aria-hidden="true">05</span>FAQ</p>
                <h2 id="faq-title" className="chapter-title">Questions <span>recruiters ask.</span></h2>
                <p>Straight answers, so the first call can skip the basics.</p>
            </Reveal>
            <TopicIndex active={active} select={select} />
            <Reveal className="answers">
                {faqs.map(({ topic, question, answer }, index) => (
                    <div
                        key={topic}
                        className="answer"
                        id={`answer-${index}`}
                        style={{ "--topics": faqs.length, "--topic": index } as CSSProperties}
                        data-selected={active === index}
                        role={indexed ? "tabpanel" : undefined}
                        aria-labelledby={indexed ? `topic-${index}` : undefined}
                        tabIndex={indexed && active === index ? 0 : undefined}
                    >
                        {indexed ? (
                            <>
                                <h3>{question}</h3>
                                <div className="panel" inert={active !== index}>
                                    <div><p><Answer text={answer} /></p></div>
                                </div>
                            </>
                        ) : (
                            <Disclosure index={index} selected={active === index} select={select} />
                        )}
                    </div>
                ))}
            </Reveal>
        </section>
    );
}
