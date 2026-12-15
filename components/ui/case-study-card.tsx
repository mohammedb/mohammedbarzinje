import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Reveal } from "@/components/ui/reveal";
import { CaseResults } from "@/components/ui/sections/case-results";
import { MarketRoute } from "@/components/ui/sections/market-route";
import { matchCount, MatchTally } from "@/components/ui/sections/record-figures";
import type { CaseStudy } from "@/lib/case-studies";
import { riddleRecord } from "@/lib/profile";

export function CaseStudyCard({ caseStudy, index }: { caseStudy: CaseStudy; index: number }) {
    return (
        <Reveal delay={index * 0.08}>
            <article className="case-card art-target">
                <div className="case-locator case-route">
                    <span className="folio"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{caseStudy.category}</span>
                    <span className="text-link" aria-hidden="true"><span>Case study</span> <ArrowRight /></span>
                </div>
                <figure className="case-print">
                    <ProjectArt art={caseStudy.art} />
                    <figcaption className="paper">
                        {caseStudy.art === "produce" ? <MarketRoute /> : (
                            <span className="case-matches label">
                                {matchCount} matches <MatchTally /> {riddleRecord.span}
                            </span>
                        )}
                    </figcaption>
                </figure>
                <h2 className="subhead">
                    <Link href={`/case-studies/${caseStudy.slug}`} className="stretched" aria-label={`Read the ${caseStudy.title} case study`}>
                        {caseStudy.title}
                    </Link>
                </h2>
                <div className="case-byline note">
                    <span>{caseStudy.role}</span>
                    <span className="date">{caseStudy.timeline}</span>
                </div>
                <p className="intro">{caseStudy.tagline}</p>
                <CaseResults results={caseStudy.results.slice(0, 2)} />
            </article>
        </Reveal>
    );
}
