import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { profile } from "@/lib/profile";

export function Footer({ onHome = false }: { onHome?: boolean }) {
    return (
        <footer className="footer wrap columns">
            <div className="footer-id">
                <BrandMark />
                <div>
                    <p>© {new Date().getFullYear()} {profile.name}</p>
                    <p>Built in {profile.location}</p>
                </div>
            </div>
            <nav aria-label="Footer">
                <a href={profile.cv} download={profile.cvFileName} className="text-link">
                    Download CV <ArrowDown aria-hidden="true" />
                </a>
                {onHome ? (
                    <a href="#hiring-summary" className="text-link">
                        Hiring summary <ArrowUp aria-hidden="true" />
                    </a>
                ) : (
                    <a href={`mailto:${profile.email}`} className="text-link">
                        Email <ArrowUpRight aria-hidden="true" />
                    </a>
                )}
                <Link href="/case-studies" className="text-link">
                    Case studies <ArrowRight aria-hidden="true" />
                </Link>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
                    LinkedIn <ArrowUpRight aria-hidden="true" />
                </a>
            </nav>
            <a href="#top" className="text-link to-top" aria-label="Back to top">
                <span><span className="to-top-detail">Back to </span>top</span>
                <span className="top-disc" aria-hidden="true"><ArrowUp /></span>
            </a>
        </footer>
    );
}
