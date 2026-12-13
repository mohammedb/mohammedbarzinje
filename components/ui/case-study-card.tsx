import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Reveal } from "@/components/ui/reveal";
import { CaseResults } from "@/components/ui/sections/case-results";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudyCard({ caseStudy, index }: { caseStudy: CaseStudy; index: number }) {
    return (
        <Reveal delay={index * 0.08}>
            <article className="case-card art-target">
                <div className="case-locator">
                    <span className="folio"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{caseStudy.category}</span>
                    <span className="date">{caseStudy.timeline}</span>
                </div>
                <ProjectArt art={caseStudy.art} />
                <h2 className="subhead">
                    <Link href={`/case-studies/${caseStudy.slug}`} className="stretched">
                        {caseStudy.title}
                    </Link>
                </h2>
                <p className="intro">{caseStudy.tagline}</p>
                <CaseResults results={caseStudy.results.slice(0, 2)} />
                <div className="case-route note">
                    <span>{caseStudy.role}</span>
                    <span className="text-link">Read the case study <ArrowRight aria-hidden="true" /></span>
                </div>
            </article>
        </Reveal>
    );
}
