import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/brand-mark";
import { profile } from "@/lib/profile";

export function Footer() {
    return (
        <footer className="footer wrap">
            <div className="footer-id">
                <BrandMark />
                <div>
                    <p>© {new Date().getFullYear()} {profile.name}</p>
                    <p>Built in {profile.location}</p>
                </div>
            </div>
            <nav aria-label="Footer">
                <Link href="/case-studies" className="text-link">Case studies</Link>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a>
                <a href={`mailto:${profile.email}`} className="text-link">Email</a>
            </nav>
            <a href="#top" className="text-link to-top">Back to top <ArrowUp aria-hidden="true" /></a>
        </footer>
    );
}
