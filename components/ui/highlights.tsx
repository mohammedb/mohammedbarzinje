import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { ConfigSwitch } from "@/components/ui/config-switch";
import { SummaryActions } from "@/components/ui/footer/summary-actions";
import { Reveal } from "@/components/ui/reveal";
import { BookComparison } from "@/components/ui/sections/book-comparison";
import { ReleaseMark } from "@/components/ui/sections/career-dial";
import { RecordFigures } from "@/components/ui/sections/record-figures";
import { CONFIGS, type ConfigId } from "@/lib/config";
import { configurations, featuredProduct, highlights, matchRecord, releases } from "@/lib/profile";

export function Highlights() {
    return (
        <section id="highlights" aria-labelledby="highlights-title" className="featured">
            <div className="wrap">
                <div className="feature-heading columns">
                    <div>
                        <h2 id="highlights-title" className="folio"><span aria-hidden="true">01</span>Highlights by role</h2>
                        <div className="stack focus-caption intro">
                            {CONFIGS.map((id) => (
                                <p key={id} data-variant={id} className="variant">{configurations[id].highlightsIntro}</p>
                            ))}
                        </div>
                    </div>
                    <ConfigSwitch labelledBy="highlights-title" />
                </div>
                <Reveal className="stack">
                    {CONFIGS.map((id) => <Feature key={id} id={id} />)}
                </Reveal>
                <aside id="hiring-summary" className="summary columns" aria-labelledby="summary-label">
                    <div className="summary-title">
                        <h3 className="label" id="summary-label">Summary for the hiring manager</h3>
                        <div className="stack intro">
                            {CONFIGS.map((id) => (
                                <p key={id} data-variant={id} className="variant">{configurations[id].role}</p>
                            ))}
                        </div>
                    </div>
                    <SummaryActions />
                </aside>
            </div>
        </section>
    );
}

function Feature({ id }: { id: ConfigId }) {
    const item = highlights[id];
    const product = featuredProduct(id);
    const release = releases.find((item) => item.featuredFor === id)!;
    return (
        <article className="variant feature-spread art-target columns" data-variant={id}>
            <div className="feature-plate">
                <ProjectArt art={product.art} feature />
                {product.art === "books" && <BookComparison />}
                {item.stats && (
                    <dl className="scoreboard">
                        {item.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt>{stat.label}</dt>
                                <dd>{stat.value === matchRecord ? <RecordFigures /> : stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
            </div>
            <div className="feature-body">
                <a className="feature-credit secondary-link" href={`#${release.id}`}>
                    <span className="leader" aria-hidden="true" />
                    <span className="feature-org">
                        {item.org}
                        {product.status && <span className="label" data-live={product.status.live}>{product.status.label}</span>}
                    </span>
                    <span className="note">{item.meta}</span>
                    <span className="label credit-route">
                        <span className="route-name">Changelog</span> <ReleaseMark entry={release} />
                    </span>
                </a>
                <h3>{item.title}</h3>
                <p className="feature-text">{item.body}</p>
                <div className="feature-links">
                    {product.caseStudy && (
                        <Link href={product.caseStudy} className="text-link stretched" aria-label={`Read case study about ${product.name}`}>
                            Read case study <ArrowRight aria-hidden="true" />
                        </Link>
                    )}
                    <a
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={product.caseStudy ? "text-link secondary-link" : "text-link stretched"}
                    >
                        Visit {new URL(product.href).hostname.replace(/^www\./, "")} <ArrowUpRight aria-hidden="true" />
                    </a>
                </div>
            </div>
        </article>
    );
}
