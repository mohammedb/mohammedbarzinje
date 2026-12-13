import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Reveal } from "@/components/ui/reveal";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyCard({ caseStudy, index }: { caseStudy: CaseStudy; index: number }) {
    return (
        <Reveal delay={index * 0.08}>
            <article className="case-card art-target">
                <ProjectArt art={caseStudy.art} />
                <div className="case-locator">
                    <span className="folio"><span aria-hidden="true">0{index + 1}</span>{caseStudy.category}</span>
                    <span className="date">{caseStudy.timeline}</span>
                </div>
                <h2 className="subhead">
                    <Link href={`/case-studies/${caseStudy.slug}`} className="stretched">
                        {caseStudy.title}<ArrowRight aria-hidden="true" />
                    </Link>
                </h2>
                <p>{caseStudy.tagline}</p>
                <dl className="case-stats">
                    {caseStudy.results.slice(0, 2).map(({ value, metric }) => (
                        <div key={metric}><dt>{metric}</dt><dd>{value}</dd></div>
                    ))}
                </dl>
                <div className="case-route note">
                    <span>{caseStudy.role}</span>
                    <span>Read the case study</span>
                </div>
            </article>
        </Reveal>
    );
}
