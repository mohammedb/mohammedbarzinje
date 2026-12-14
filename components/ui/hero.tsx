import { ArrowDown } from "lucide-react";
import { Portrait } from "@/components/ui/portrait";
import { CONFIGS } from "@/lib/config";
import { configurations, profile } from "@/lib/profile";

export function Hero() {
    return (
        <section id="top" aria-labelledby="hero-title" className="cover">
            <div className="wrap">
                <div className="cover-stage">
                    <p className="availability">
                        <span className="status-light" aria-hidden="true" />
                        Available now
                        <span className="location">{profile.location}</span>
                    </p>
                    <h1 id="hero-title" className="cover-title">
                        <span className="sr-only">{profile.name}. </span>
                        <span className="cover-built">Built to</span>{" "}
                        <em>ship<span className="cover-point">.</span></em>
                    </h1>
                    <div className="cover-art">
                        <Portrait />
                    </div>
                    <div className="stack cover-intro intro">
                        {CONFIGS.map((id) => (
                            <p key={id} data-variant={id} className="variant">{configurations[id].pitch}</p>
                        ))}
                    </div>
                    <div id="hero-actions" className="cover-actions">
                        <a href={profile.cv} download={profile.cvFileName} className="btn btn-ghost">
                            Download CV <ArrowDown size={19} aria-hidden="true" />
                        </a>
                        <a href="#highlights" className="text-link">
                            View work <ArrowDown size={18} aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
