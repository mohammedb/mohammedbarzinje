"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import { Capability } from "@/components/ui/art/capability";
import { Reveal } from "@/components/ui/reveal";
import { useDisclosure } from "@/components/ui/sections/use-disclosure";
import { clients, specGroups } from "@/lib/profile";

const skills = specGroups.filter((group) => group.key);
const details = specGroups.filter((group) => !group.key);

export function Specs() {
    const { open, toggle } = useDisclosure();
    return (
        <>
            <div className="paper clients">
                <div className="wrap">
                    <p className="label">Worked with</p>
                    <ul>
                        {clients.map((client) => (
                            <li key={client.alt}>
                                <Image
                                    src={client.src}
                                    alt={client.alt}
                                    width={client.width}
                                    height={client.height}
                                    sizes="180px"
                                    style={{ height: client.displayHeight, width: "auto" }}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <section id="specs" aria-labelledby="specs-title" className="specs wrap">
                <Reveal className="spec-head columns">
                    <div>
                        <p className="folio"><span aria-hidden="true">04</span>Capabilities</p>
                        <h2 id="specs-title" className="chapter-title">Tech specs.</h2>
                    </div>
                    <p className="intro">The details hiring teams ask about, on one sheet.</p>
                </Reveal>
                <Reveal>
                    <dl className="skills">
                        {skills.map((group, i) => (
                            <div key={group.key} className={`skill-${group.key}`}>
                                <dt>
                                    <Capability index={i} />
                                    <span className="subhead">{group.label}</span>
                                </dt>
                                <dd>
                                    <ul>
                                        {group.items.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
                <div className="full-specs">
                    <button
                        type="button"
                        id="spec-toggle"
                        aria-expanded={open}
                        aria-controls="full-specs"
                        onClick={toggle}
                        className="disclosure"
                    >
                        <span>
                            Full specifications
                            <span className="note">Roles, location, stack, languages, education and the Riddle record</span>
                        </span>
                        <Plus aria-hidden="true" />
                    </button>
                    <div className="panel" id="full-specs" role="region" aria-labelledby="spec-toggle" inert={!open}>
                        <div>
                            <dl className="columns">
                                {details.map((group) => (
                                    <div key={group.label} className="spec-detail" data-spec={group.label}>
                                        <dt className="label">{group.label}</dt>
                                        <dd>
                                            <ul>
                                                {group.items.map((item) => <li key={item}>{item}</li>)}
                                            </ul>
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
