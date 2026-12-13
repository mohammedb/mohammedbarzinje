import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { ConfigSwitch } from "@/components/ui/config-switch";
import { Reveal } from "@/components/ui/reveal";
import { CONFIGS, type ConfigId } from "@/lib/config";
import { configurations, featuredProduct, highlights } from "@/lib/profile";

export function Highlights() {
    return (
        <section id="highlights" aria-labelledby="highlights-title" className="featured wrap">
            <div className="feature-heading">
                <div>
                    <h2 id="highlights-title" className="folio"><span aria-hidden="true">01</span>Highlights by role</h2>
                    <div className="stack focus-caption">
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
        </section>
    );
}

function Feature({ id }: { id: ConfigId }) {
    const item = highlights[id];
    const product = featuredProduct(id);
    return (
        <article className="variant feature-spread art-target columns" data-variant={id}>
            <div className="feature-plate">
                <ProjectArt art={product.art} feature />
                {item.stats && (
                    <dl className="scoreboard">
                        {item.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt>{stat.label}</dt>
                                <dd>{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
            </div>
            <div className="feature-body">
                <p className="feature-credit">
                    <span className="leader" aria-hidden="true" />
                    {item.org}
                    {product.status && <span className="label">{product.status.label}</span>}
                </p>
                <p className="note">{item.meta}</p>
                <h3>{item.title}</h3>
                <p className="feature-text">{item.body}</p>
                <div className="feature-links">
                    {product.caseStudy && (
                        <Link href={product.caseStudy} className="text-link stretched">
                            Read the case study <ArrowRight aria-hidden="true" />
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
