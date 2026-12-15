"use client";

import { ArrowUp, Plus } from "lucide-react";
import Image from "next/image";
import { Capability } from "@/components/ui/art/capability";
import { Reveal } from "@/components/ui/reveal";
import { useDisclosure } from "@/components/ui/sections/use-disclosure";
import { capabilities, clients, releases, specGroups } from "@/lib/profile";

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
                    <p className="folio"><span aria-hidden="true">04</span>Skills</p>
                    <h2 id="specs-title" className="chapter-title">Tech <span>specs.</span></h2>
                    <p>The details hiring teams ask about, on one sheet.</p>
                </Reveal>
                <Reveal>
                    <dl className="skills">
                        {capabilities.map((group) => {
                            const release = releases.find((entry) => entry.org === group.org)!;
                            return (
                                <div key={group.key} className={`skill-${group.key}`}>
                                    <dt>
                                        <Capability group={group} />
                                        <span className="subhead">{group.label}</span>
                                    </dt>
                                    <dd>
                                        <a
                                            className="skill-source"
                                            href={`#${release.id}`}
                                            aria-label={`${group.outcome}. View ${release.role} at ${release.org} in the changelog`}
                                        >
                                            <span>{group.outcome}</span>
                                            <ArrowUp aria-hidden="true" />
                                        </a>
                                        <ul>
                                            {group.items.map((item) => <li key={item}>{item}</li>)}
                                        </ul>
                                    </dd>
                                </div>
                            );
                        })}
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
                                {specGroups.map((group) => (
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
