import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Reveal } from "@/components/ui/reveal";
import { BookComparison } from "@/components/ui/sections/book-comparison";
import { RecordFigures } from "@/components/ui/sections/record-figures";
import { CONFIGS } from "@/lib/config";
import { alsoBuilt, enkeltTools, highlights, products, releases, riddleRecord, type Product } from "@/lib/profile";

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

// In the Product Lead lineup this is the wide story. Follow the ten tools
// into one platform, keeping the dashboard's sample data in its own frame.
function PlatformPrint() {
    return (
        <div className="platform-print">
            <ProjectArt art="dashboard" inspect />
            <div className="tool-count" role="img" aria-label={`${enkeltTools} tools in one platform`}>
                <span><b>{enkeltTools}</b><span className="label">Tools</span></span>
                <svg viewBox="0 0 130 114" preserveAspectRatio="none" stroke="currentColor" strokeWidth="3" fill="none" aria-hidden="true">
                    {Array.from({ length: enkeltTools }, (_, index) => {
                        const y = 3 + index * 12;
                        return <path key={index} d={`M0 ${y}H14C60 ${y} 61 57 108 57H130`} pathLength="1" />;
                    })}
                </svg>
                <span><b>1</b><span className="label">Platform</span></span>
            </div>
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
    return <ProjectArt art={art} inspect />;
}

function ProductCard({ product }: { product: Product }) {
    const release = releases.find((item) => item.project === product.art);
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
                        <p className="note product-role">{product.role}</p>
                        {release ? (
                            <a
                                href={`#${release.id}`}
                                className="project-date secondary-link date"
                                aria-label={`${[product.status?.label, product.period ?? "Now", release.org].filter(Boolean).join(", ")} in the changelog`}
                            >
                                {status}
                                <span>{product.period ?? "Now"}</span>
                                <ArrowDown aria-hidden="true" />
                            </a>
                        ) : status}
                    </div>
                    <p className="product-description">
                        {product.description}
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
