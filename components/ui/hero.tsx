import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Portrait } from "@/components/ui/portrait";
import { CONFIGS } from "@/lib/config";
import { configurations, heroCallouts, profile } from "@/lib/profile";

export function Hero() {
    return (
        <section id="top" aria-labelledby="hero-title" className="cover">
            <div className="wrap">
                <div className="cover-stage">
                    <div className="cover-copy">
                        <p className="availability">
                            <span className="status-light" aria-hidden="true" />
                            Available now
                            <span className="location">{profile.location}</span>
                        </p>
                        <h1 id="hero-title" className="cover-title">
                            <span className="sr-only">{profile.name}. </span>
                            <span className="cover-built">Built to</span>{" "}
                            <em>ship.</em>
                        </h1>
                        <div className="stack cover-intro intro">
                            {CONFIGS.map((id) => (
                                <p key={id} data-variant={id} className="variant">{configurations[id].pitch}</p>
                            ))}
                        </div>
                        <div id="hero-actions" className="cover-actions">
                            <a href={profile.cv} download={profile.cvFileName} className="btn btn-primary">
                                Download CV <ArrowDown size={19} aria-hidden="true" />
                            </a>
                            <a href={`mailto:${profile.email}`} className="text-link">
                                Email me <ArrowUpRight size={18} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className="cover-art">
                        <Portrait />
                    </div>
                </div>
                <div className="cover-data">
                    <dl>
                        {heroCallouts.map(({ value, label }) => {
                            const [number, ...unit] = value.split(" ");
                            return (
                                <div key={value}>
                                    <dt>{label}</dt>
                                    <dd><span>{number}</span> {unit.join(" ")}</dd>
                                </div>
                            );
                        })}
                    </dl>
                    <a className="text-link" href="#highlights">
                        Explore work <ArrowDown aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
