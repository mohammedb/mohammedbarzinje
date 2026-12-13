"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CareerDial } from "@/components/ui/sections/career-dial";
import { Reveal } from "@/components/ui/reveal";
import { currentReleases, pastReleases, type Release } from "@/lib/profile";

const releases = [...currentReleases, ...pastReleases];

export function Changelog() {
    const list = useRef<HTMLOListElement>(null);
    const [reading, setReading] = useState(0);
    const [pointed, setPointed] = useState<number | null>(null);
    const selected = pointed ?? reading;

    useEffect(() => {
        const rows = Array.from(list.current?.children ?? []);
        if (!rows.length || !("IntersectionObserver" in window)) return;
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) setReading(rows.indexOf(entry.target));
            }
        }, { rootMargin: "-38% 0px -54% 0px" });
        rows.forEach((row) => observer.observe(row));
        return () => observer.disconnect();
    }, []);

    return (
        <section id="experience" aria-labelledby="experience-title" className="paper changelog">
            <div className="wrap columns">
                <div className="chronology">
                    <div>
                        <p className="folio"><span aria-hidden="true">03</span>Changelog</p>
                        <h2 id="experience-title" className="chapter-title">Every release since 2015.</h2>
                        <p className="note">Roles, launches and founder seats, newest first.</p>
                    </div>
                    <CareerDial entry={releases[selected]} current={selected < currentReleases.length} />
                </div>
                <ol className="history" ref={list} onMouseLeave={() => setPointed(null)}>
                    {releases.map((release, i) => (
                        <li
                            key={release.org}
                            data-reading={i === selected}
                            data-role={release.featuredFor}
                            onMouseEnter={() => setPointed(i)}
                            onFocus={() => setPointed(i)}
                            onBlur={() => setPointed(null)}
                        >
                            <Reveal className="entry">
                                <div className="entry-date">
                                    <p className="date">{i < currentReleases.length ? "Now" : release.period}</p>
                                    {release.featuredFor && <span className="focus-flag label">In focus</span>}
                                </div>
                                <div>
                                    <h3 className="subhead"><Organization entry={release} /></h3>
                                    <p className="entry-role">
                                        {release.role}
                                        {i < currentReleases.length && release.period && <span>{release.period}</span>}
                                    </p>
                                    <p className="entry-summary">{release.summary}</p>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function Organization({ entry }: { entry: Release }) {
    if (!entry.href) return entry.org;
    return entry.href.startsWith("/") ? (
        <Link href={entry.href}><span>{entry.org}</span> <ArrowRight aria-hidden="true" /></Link>
    ) : (
        <a href={entry.href} target="_blank" rel="noopener noreferrer">
            <span>{entry.org}</span> <ArrowUpRight aria-hidden="true" />
        </a>
    );
}
