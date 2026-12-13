import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectArt } from "@/components/ui/art/project-art";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { Reveal } from "@/components/ui/reveal";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";

interface CaseStudyContentProps {
  caseStudy: CaseStudy;
  currentSlug: string;
}

export function CaseStudyContent({ caseStudy, currentSlug }: CaseStudyContentProps) {
  const others = caseStudies.filter((cs) => cs.slug !== currentSlug);
  const { title, art, category, tagline, timeline, role, externalLink, technologies } = caseStudy;
  return (
    <>
      <Navbar />
      <main id="main">
        <article>
          <header id="top" className="case-container wrap">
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
                <p className="folio"><span>Case study</span>{category}</p>
                <h1>{title}</h1>
                <p className="intro">{tagline}</p>
              </div>
              <ProjectArt art={art} feature />
            </div>
            <dl className="case-meta">
              <Meta label="Timeline" value={timeline} />
              <Meta label="Role" value={role} />
              <Meta label="Category" value={category} />
              <Meta label="Stack" value={`${technologies.length} tools`} />
            </dl>
          </header>
          <div className="paper case-story">
            <div className="wrap">
              <div className="columns case-text">
                <div className="case-chapters">
                  <Chapter index="01" title="The challenge"><p>{caseStudy.challenge}</p></Chapter>
                  <Chapter index="02" title="The solution"><p>{caseStudy.solution}</p></Chapter>
                </div>
                {caseStudy.logo && (
                  <figure className="case-screen">
                    <Image
                      src={caseStudy.logo}
                      alt={`${title} website`}
                      width={1600}
                      height={1000}
                      sizes="(min-width: 900px) 46vw, 94vw"
                    />
                    <figcaption className="note">{title} website</figcaption>
                  </figure>
                )}
              </div>
              <Chapter index="03" title="Results">
                <dl className="case-stats">
                  {caseStudy.results.map(({ metric, value }) => (
                    <div key={metric}><dt>{metric}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              </Chapter>
              <Chapter index="04" title="Technologies">
                <ul className="case-tech">
                  {technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </Chapter>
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

function Meta({ label, value }: { label: string; value: string }) {
  return <div><dt className="label">{label}</dt><dd>{value}</dd></div>;
}

function Chapter({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="case-chapter">
        <h2 className="subhead"><span className="label">{index}</span>{title}</h2>
        {children}
      </section>
    </Reveal>
  );
}
