import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Reveal } from "@/components/ui/reveal";
import { BookComparison } from "@/components/ui/sections/book-comparison";
import { MarketRoute } from "@/components/ui/sections/market-route";
import { RecordFigures } from "@/components/ui/sections/record-figures";
import { CONFIGS } from "@/lib/config";
import { alsoBuilt, orgsideTools, highlights, products, releases, riddleRecord, type Product } from "@/lib/profile";

export function Lineup() {
    return (
        <section id="work" aria-labelledby="work-title" className="lineup wrap">
            <Reveal className="lineup-top columns">
                <div>
                    <p className="folio"><span aria-hidden="true">02</span>Work</p>
                    <h2 id="work-title" className="chapter-title">The lineup.</h2>
                </div>
                <div className="stack intro lineup-intro">
                    {CONFIGS.map((id) => (
                        <p key={id} data-variant={id} className="variant">{highlights[id].lineup}</p>
                    ))}
                </div>
            </Reveal>
            <ul className="columns gallery">
                {products.map((product) => (
                    <li key={product.name} id={`project-${product.art}`} className={`gallery-item project-${product.art}`}>
                        <ProductCard product={product} />
                    </li>
                ))}
            </ul>
            <div className="lineup-index">
                <p>
                    Also built{" "}
                    <a className="text-link" href={alsoBuilt.href} target="_blank" rel="noopener noreferrer">
                        samtakhelse.no <ArrowUpRight aria-hidden="true" />
                    </a>
                    <span>{alsoBuilt.name}, {alsoBuilt.note}</span>
                </p>
                <Link className="text-link" href="/case-studies">
                    All case studies <ArrowRight aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}

function RecordPrint() {
    return (
        <figure className="record-print">
            <ProjectArt art="riddle" />
            <figcaption className="match-record">
                <span className="label">Match record</span>
                <RecordFigures />
                <span className="label">{riddleRecord.span}</span>
            </figcaption>
        </figure>
    );
}

// One line per tool. The bundle ends at the same punched hand as the
// selector. Keep the real count separate from the team's demo reading.
function PlatformPrint() {
    const lines = useId();
    return (
        <div className="platform-print">
            <div className="tool-count" role="img" aria-label={`${orgsideTools} tools in one platform`}>
                <span><b>{orgsideTools}</b><span className="label">Tools</span></span>
                <span className="tool-path" aria-hidden="true">
                    <svg viewBox="0 0 160 120" preserveAspectRatio="none" stroke="currentColor" strokeWidth="5.5" fill="none">
                        <defs>
                            <g id={lines}>
                                {Array.from({ length: orgsideTools }, (_, index) => {
                                    const y = (index + .5) * 120 / orgsideTools;
                                    return <path key={index} d={`M0 ${y}H12C72 ${y} 74 60 135 60H142`} />;
                                })}
                            </g>
                        </defs>
                        <use href={`#${lines}`} opacity=".5" />
                        <use href={`#${lines}`} className="tool-flow" />
                    </svg>
                </span>
                <span><b>1</b><span className="label">Platform</span></span>
            </div>
            <ProjectArt art="dashboard" inspect />
        </div>
    );
}

function LineupArt({ art }: Pick<Product, "art">) {
    if (art === "books") {
        return (
            <div className="book-study">
                <ProjectArt art={art} />
                <BookComparison compare />
            </div>
        );
    }
    if (art === "riddle") return <RecordPrint />;
    if (art === "dashboard") return <PlatformPrint />;
    if (art === "produce") {
        return (
            <figure className="market-print">
                <ProjectArt art={art} />
                <figcaption className="paper"><MarketRoute /></figcaption>
            </figure>
        );
    }
    return <ProjectArt art={art} inspect />;
}

// Use the same PM abbreviation as the World Cup credit on short lines.
// Retain the full title for assistive technology and the abbreviation hint.
function RoleCredit({ role }: Pick<Product, "role">) {
    const short = role.replace("Product Manager", "PM");
    if (short === role) return <p className="note product-role">{role}</p>;
    return (
        <p className="note product-role">
            <span>{role}</span>
            <abbr title={role} aria-hidden="true">{short}</abbr>
        </p>
    );
}

function ProductCard({ product }: { product: Product }) {
    const release = releases.find((item) => item.project === product.art);
    const isRecord = product.art === "riddle";
    // Keep the score and tournament name intact on short lines without
    // changing the spaces in the original sentence for copying.
    const description = isRecord
        ? product.description.split(/(a \d+-\d+ run and|EU Masters)/).map((part, index) =>
            index % 2 ? <span key={part} className="whitespace-nowrap">{part}</span> : part
        )
        : product.description;
    const status = product.status && (
        <span className="label" data-live={product.status.live}>{product.status.label}</span>
    );
    return (
        <Reveal>
            <article className="art-target product">
                <LineupArt art={product.art} />
                <div className="product-caption">
                    <div className="product-heading">
                        <h3 className="subhead">
                            <a href={product.href} target="_blank" rel="noopener noreferrer" className="stretched">
                                <span>{product.name}</span><ArrowUpRight aria-hidden="true" />
                            </a>
                        </h3>
                        <div className="product-meta">
                            <RoleCredit role={product.role} />
                            {release ? (
                                <a
                                    href={`#${release.id}`}
                                    className="project-date secondary-link date"
                                    aria-label={`${[product.status?.label, product.period ?? "Now", release.org].filter(Boolean).join(", ")} in the changelog`}
                                >
                                    {status}{" "}
                                    <span>{product.period ?? "Now"}</span>
                                    <ArrowDown aria-hidden="true" />
                                </a>
                            ) : status}
                        </div>
                    </div>
                    <p className={isRecord ? "product-result subhead" : "product-description"}>
                        {description}
                        {product.detail && <span> {product.detail}</span>}
                    </p>
                    {product.caseStudy && (
                        <Link href={product.caseStudy} aria-label={`Read the ${product.name} case study`} className="text-link secondary-link">
                            Case study <ArrowRight aria-hidden="true" />
                        </Link>
                    )}
                </div>
            </article>
        </Reveal>
    );
}
