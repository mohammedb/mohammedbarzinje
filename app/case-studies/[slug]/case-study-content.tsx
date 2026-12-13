import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Reveal } from "@/components/ui/reveal";
import { CaseResults } from "@/components/ui/sections/case-results";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";

interface CaseStudyContentProps {
  caseStudy: CaseStudy;
  currentSlug: string;
}

export function CaseStudyContent({ caseStudy, currentSlug }: CaseStudyContentProps) {
  const others = caseStudies.filter((cs) => cs.slug !== currentSlug);
  const { title, art, category, tagline, timeline, role, externalLink, technologies, results } = caseStudy;
  const stage = results.find(({ metric }) => metric === "Stage")?.value;
  return (
    <>
      <Navbar />
      <main id="main">
        <article>
          <header id="top" className="case-container case-masthead wrap">
            <div className="case-links">
              <Link href="/case-studies" className="text-link">
                <ArrowLeft aria-hidden="true" /> All cases
              </Link>
              {externalLink && (
                <a href={externalLink} target="_blank" rel="noopener noreferrer" className="text-link">
                  Visit site <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="case-cover columns rise">
              <div className="case-title">
                <p className="folio"><span>Case study</span>{[category, stage].filter(Boolean).join(" / ")}</p>
                <h1>{title}</h1>
                <p className="intro">{tagline}</p>
                <dl className="case-meta">
                  <div><dt className="label">Role</dt><dd>{role}</dd></div>
                  <div><dt className="label">Timeline</dt><dd>{timeline}</dd></div>
                  <div>
                    <dt className="label">Stack</dt>
                    <dd>
                      <a href="#technologies" className="text-link">
                        {technologies.length} tools <ArrowDownRight aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <ProjectArt art={art} feature />
            </div>
            <CaseResults results={results} />
          </header>
          <div className="paper case-story">
            <div className="wrap">
              <Reveal>
                <section className="case-challenge columns">
                  <ChapterHeading index="01" title="The challenge" />
                  <p className="intro">{caseStudy.challenge}</p>
                </section>
              </Reveal>
              <div className="columns case-evidence">
                {caseStudy.logo && (
                  <figure className="case-screen">
                    <a href={caseStudy.logo} target="_blank" rel="noopener noreferrer" aria-label={`View full size screenshot of the ${title} website`}>
                      <Image
                        src={caseStudy.logo}
                        alt={`${title} website`}
                        width={1600}
                        height={1000}
                        sizes="(min-width: 1500px) 830px, (min-width: 960px) 53vw, 94vw"
                      />
                    </a>
                    <figcaption className="note">
                      {title} website
                      <span>View full size <ArrowUpRight aria-hidden="true" /></span>
                    </figcaption>
                  </figure>
                )}
                <Reveal className="case-solution">
                  <section>
                    <ChapterHeading index="02" title="The solution" />
                    <p>{caseStudy.solution}</p>
                  </section>
                </Reveal>
              </div>
              <section className="case-tools columns" id="technologies">
                <ChapterHeading index="03" title="Technologies" />
                <ul>
                  {technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </section>
            </div>
          </div>
        </article>
        {others.length > 0 && (
          <section aria-labelledby="more-cases-title" className="highlighter case-next">
            <div className="wrap">
              <h2 id="more-cases-title" className="label">Continue reading</h2>
              <ul>
                {others.map((cs) => (
                  <li key={cs.slug}>
                    <Link href={`/case-studies/${cs.slug}`}>
                      <span className="chapter-title">{cs.title} <ArrowRight aria-hidden="true" /></span>
                      <span>{cs.category} / {cs.tagline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

function ChapterHeading({ index, title }: { index: string; title: string }) {
  return (
    <h2 className="subhead">
      <span className="label" aria-hidden="true">{index}</span>
      {title}
    </h2>
  );
}
