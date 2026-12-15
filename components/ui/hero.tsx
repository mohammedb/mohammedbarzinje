import { ArrowDown } from "lucide-react";
import { Portrait } from "@/components/ui/portrait";
import { CONFIGS } from "@/lib/config";
import { configurations, profile } from "@/lib/profile";

// The opening phrase gives the role before the examples in each pitch.
function Pitch({ text }: { text: string }) {
    const end = text.includes(": ") ? text.indexOf(": ") + 1 : text.indexOf(" with ");
    if (end < 1) return text;

    return (
        <>
            <strong>{text.slice(0, end)}</strong>
            {text.slice(end)}
        </>
    );
}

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
                            <p key={id} data-variant={id} className="variant">
                                <Pitch text={configurations[id].pitch} />
                            </p>
                        ))}
                    </div>
                    <div id="hero-actions" className="cover-actions">
                        <a href={profile.cv} download={profile.cvFileName} className="btn btn-primary">
                            Download CV <ArrowDown size={19} aria-hidden="true" />
                        </a>
                        <a href="#highlights" className="text-link">View work</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
