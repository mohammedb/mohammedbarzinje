import { ArrowLeft } from "lucide-react";
import { ProfileLink } from "@/components/ui/nav/profile-link";
import { caseStudies } from "@/lib/case-studies";
import { CaseStudyCard } from "@/components/ui/case-study-card";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";

export function CaseStudiesContent() {
  return (
    <>
      <Navbar />
      <main id="main" className="case-index">
        <section id="top" aria-labelledby="case-studies-title" className="wrap case-container">
          <ProfileLink section="work" className="text-link">
            <ArrowLeft aria-hidden="true" /> Back to work
          </ProfileLink>
          <div className="rise case-index-title columns">
            <h1 id="case-studies-title">Selected <em>deep dives.</em></h1>
            <p className="intro">
              A closer look at the challenges, decisions, and outcomes behind a few of the projects I&apos;ve owned
              end-to-end.
            </p>
          </div>
          <ul className="case-pair">
            {caseStudies.map((study, index) => (
              <li key={study.slug}>
                <CaseStudyCard caseStudy={study} index={index} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
