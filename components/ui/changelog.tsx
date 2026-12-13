"use client";

import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CareerDial } from "@/components/ui/sections/career-dial";
import { Reveal } from "@/components/ui/reveal";
import { configurations, currentReleases, pastReleases, type Release } from "@/lib/profile";

const releases = [...currentReleases, ...pastReleases];

export function Changelog() {
    const list = useRef<HTMLOListElement>(null);
    const [reading, setReading] = useState({ index: 0, tracking: false });
    const [preview, setPreview] = useState<number | null>(null);
    const selected = preview ?? reading.index;

    useEffect(() => {
        const rows = Array.from(list.current?.children ?? []);
        if (!rows.length || !("IntersectionObserver" in window)) return;
        // A thin reading line gives the same date in either scroll direction.
        // Measure it in pixels so it stays relative to height even in landscape.
        let observer: IntersectionObserver;
        const watch = () => {
            observer?.disconnect();
            const height = window.innerHeight;
            const line = Math.round(height * 0.42);
            observer = new IntersectionObserver(() => {
                const bounds = rows.map((row) => row.getBoundingClientRect());
                const index = bounds.findLastIndex((row) => row.top <= line);
                const tracking = index >= 0 && bounds[index].bottom >= line;
                setReading({ index: Math.max(0, index), tracking });
                // A keyboard link can keep focus long after it has scrolled away.
                setPreview((i) => i !== null && bounds[i].bottom > 0 && bounds[i].top < height ? i : null);
            }, { rootMargin: `-${line}px 0px ${line + 1 - height}px 0px` });
            rows.forEach((row) => observer.observe(row));
        };
        watch();
        window.addEventListener("resize", watch);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", watch);
        };
    }, []);

    return (
        <section
            id="experience"
            aria-labelledby="experience-title"
            className="paper changelog"
            data-tracking={reading.tracking || preview !== null}
        >
            <div className="wrap columns">
                <div className="chronology">
                    <div>
                        <p className="folio"><span aria-hidden="true">03</span>Changelog</p>
                        <h2 id="experience-title" className="chapter-title">Every release since 2015.</h2>
                        <p className="note">Roles, launches and founder seats, newest first.</p>
                    </div>
                    <CareerDial entry={releases[selected]} current={selected < currentReleases.length} />
                </div>
                <ol className="history" ref={list}>
                    {releases.map((release, i) => (
                        <li
                            key={release.org}
                            data-reading={i === selected}
                            data-role={release.featuredFor}
                            onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(i); }}
                            onPointerLeave={() => setPreview(null)}
                            onFocus={(event) => { if (event.target.matches(":focus-visible")) setPreview(i); }}
                            onBlur={() => setPreview(null)}
                        >
                            <Reveal className="entry">
                                <div className="entry-date">
                                    <p className="date">{i < currentReleases.length ? "Now" : release.period}</p>
                                    {release.featuredFor && (
                                        <a
                                            className="focus-flag label"
                                            href="#highlights"
                                            aria-label={`Back to ${configurations[release.featuredFor].label} highlights`}
                                        >
                                            <ArrowUp aria-hidden="true" /> Highlights
                                        </a>
                                    )}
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
