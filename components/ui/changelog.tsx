"use client";

import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CareerDial } from "@/components/ui/sections/career-dial";
import { CareerOpening } from "@/components/ui/sections/career-opening";
import { Reveal } from "@/components/ui/reveal";
import { capabilities, configurations, currentReleases, releases, type Release } from "@/lib/profile";

const skillByEmployer = new Map<string, string>(capabilities.map(({ org, key }) => [org, key]));
// Scrolling changes the reading dial, but the printed key follows the chosen role.
const opening = <CareerOpening />;

export function Changelog() {
    const list = useRef<HTMLOListElement>(null);
    const [reading, setReading] = useState({ index: 0, tracking: false, pinned: "none" });
    const [preview, setPreview] = useState<number | null>(null);
    const selected = preview ?? reading.index;

    // The controls, selected date and arc always use the same row, even when
    // two current roles have the same date. Native scrolling respects the header.
    function goTo(index: number) {
        if (!releases[index]) return;
        // A preview can point to a neighbor of an already aligned row.
        // In that case the browser has no distance to scroll.
        setPreview(null);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(releases[index].id)?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
    }

    useEffect(() => {
        const timeline = list.current;
        if (!timeline) return;
        const rows = Array.from(timeline.children);
        const hover = window.matchMedia("(any-hover: hover)");
        // WebKit can fire pointermove when the page moves under a still mouse,
        // and reports zero movement even on the first real hover. Track the
        // viewport position before the pointer enters the list as well.
        let x = -1;
        let y = -1;
        const point = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || !hover.matches) return;
            if (event.clientX === x && event.clientY === y) return;
            x = event.clientX;
            y = event.clientY;
            const target = event.target;
            if (!(target instanceof Node) || !timeline.contains(target)) return;
            const index = rows.findIndex((row) => row.contains(target));
            if (index >= 0) setPreview(index);
        };
        window.addEventListener("pointermove", point, { passive: true });
        return () => window.removeEventListener("pointermove", point);
    }, []);

    useEffect(() => {
        const timeline = list.current;
        if (!timeline?.children.length || !("IntersectionObserver" in window)) return;
        const rows = Array.from(timeline.children);
        const dates = timeline.querySelectorAll(".entry-date .date");
        const names = timeline.querySelectorAll("h3");
        // Read the exact same line as the incoming links. A registered CSS
        // length resolves to pixels, including the cap on taller screens.
        let observer: IntersectionObserver;
        let ends: IntersectionObserver;
        const watch = () => {
            observer?.disconnect();
            ends?.disconnect();
            const height = window.innerHeight;
            const style = getComputedStyle(timeline);
            const readingLine = style.getPropertyValue("--reading-line");
            const line = Math.round(readingLine.endsWith("px") ? parseFloat(readingLine) : height * 0.42);
            // On a phone, watch the strip between the sticky controls and
            // the reading line. Pick up each date and name as it leaves.
            const edge = parseFloat(style.getPropertyValue("--reading-edge")) || 0;
            const top = edge || line;
            const bottom = Math.max(line, top + 1);
            const read = () => {
                const bounds = rows.map((row) => row.getBoundingClientRect());
                const index = bounds.findLastIndex((row) => row.top <= line);
                const tracking = index >= 0 && bounds[index].bottom >= line;
                let pinned = "none";
                if (edge && index >= 0 && dates[index].getBoundingClientRect().top < edge) {
                    pinned = names[index].getBoundingClientRect().bottom <= edge ? "role" : "date";
                }
                setReading({ index: Math.max(0, index), tracking, pinned });
            };
            observer = new IntersectionObserver(read, {
                rootMargin: `-${top}px 0px ${bottom - height}px 0px`,
                threshold: edge ? [0, 1] : 0,
            });
            rows.forEach((row) => observer.observe(row));
            if (edge) {
                dates.forEach((date) => observer.observe(date));
                names.forEach((name) => observer.observe(name));
            }
            // An instant jump can cross the entire list without a row ever
            // touching the reading line. Resync as either end comes into view,
            // allowing for the controls just above the first entry.
            ends = new IntersectionObserver(read, { rootMargin: `0px 0px ${line}px` });
            ends.observe(rows[0]);
            ends.observe(rows[rows.length - 1]);
        };
        watch();
        window.addEventListener("resize", watch);
        return () => {
            observer.disconnect();
            ends.disconnect();
            window.removeEventListener("resize", watch);
        };
    }, []);

    useEffect(() => {
        if (preview === null) return;
        // Tabbing can scroll a link into view over several frames. Follow it
        // until it leaves, even if it started entirely outside the viewport.
        const focused = document.activeElement;
        if (
            focused?.matches(":focus-visible") &&
            list.current?.children[preview]?.contains(focused) &&
            "IntersectionObserver" in window
        ) {
            let seen = false;
            const observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) seen = true;
                else if (seen) setPreview(null);
            });
            observer.observe(focused);
            return () => observer.disconnect();
        }
        // Scrolling under a stationary pointer returns to the reading line.
        const reset = () => setPreview(null);
        window.addEventListener("scroll", reset, { once: true, passive: true });
        return () => window.removeEventListener("scroll", reset);
    }, [preview]);

    return (
        <section
            id="experience"
            aria-labelledby="experience-title"
            className="paper changelog"
            data-tracking={reading.tracking || preview !== null}
            data-dial-position={reading.tracking ? "docked" : reading.index === 0 ? "intro" : "end"}
            data-pinned={selected === reading.index ? reading.pinned : "none"}
        >
            {opening}
            <div className="wrap columns career-reader">
                <div className="chronology">
                    <div className="career-control">
                        <CareerDial
                            entry={releases[selected]}
                            current={selected < currentReleases.length}
                            position={selected + 1}
                            count={releases.length}
                        />
                        <div className="career-steps" role="group" aria-label="Browse experience">
                            <button
                                type="button"
                                aria-label="Previous role"
                                aria-describedby={selected > 0 ? `role-name-${selected - 1}` : undefined}
                                aria-disabled={selected === 0}
                                onClick={() => goTo(selected - 1)}
                            >
                                <ArrowUp aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next role"
                                aria-describedby={selected < releases.length - 1 ? `role-name-${selected + 1}` : undefined}
                                aria-disabled={selected === releases.length - 1}
                                onClick={() => goTo(selected + 1)}
                            >
                                <ArrowDown aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </div>
                <ol className="history" ref={list}>
                    {releases.map((release, i) => (
                        <li
                            key={release.org}
                            aria-current={i === selected ? "step" : undefined}
                            data-reading={i === selected}
                            data-role={release.featuredFor}
                            data-evidence={skillByEmployer.get(release.org)}
                            onPointerLeave={(event) => {
                                if (event.pointerType === "mouse" && preview === i && !event.currentTarget.matches(":focus-within")) {
                                    setPreview(null);
                                }
                            }}
                            onPointerUp={(event) => { if (event.pointerType === "touch") setPreview(i); }}
                            onFocus={(event) => { if (event.target.matches(":focus-visible")) setPreview(i); }}
                            onBlur={() => setPreview(null)}
                        >
                            <span className="release-target" id={release.id} aria-hidden="true" />
                            <Reveal className="entry">
                                <div className="entry-date">
                                    <p className="date">{i < currentReleases.length ? "Now" : release.period}</p>
                                    {release.project && (
                                        <a
                                            className="work-flag label"
                                            href={`#project-${release.project}`}
                                            aria-label={`View work from ${release.org}`}
                                        >
                                            <ArrowUp aria-hidden="true" /> Work
                                        </a>
                                    )}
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
                                    <h3 className="subhead" id={`role-name-${i}`}><Organization entry={release} /></h3>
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
