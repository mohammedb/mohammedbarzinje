import Image from "next/image";
import { ArtToggle } from "@/components/ui/art/art-toggle";
import { LogoStage } from "@/components/ui/logo-stage";
import type { ProductArt } from "@/lib/profile";
import hardcover from "@/public/art/papriko-hardcover.webp";
import matchDial from "@/public/art/match-dial.webp";
import countdown from "@/public/art/match-countdown.webp";
import teamForm from "@/public/art/match-form.webp";
import team from "@/public/art/team.webp";
import tomatoes from "@/public/art/tomatoes.webp";
import caster from "@/public/art/studio-caster.webp";
import scenes from "@/public/art/studio-scenes.webp";

interface ArtProps {
    art: ProductArt;
    feature?: boolean;
    inspect?: boolean;
}

const alternateViews: Partial<Record<ProductArt, string>> = {
    "world-cup": "Show the Gamers8 stage in Riyadh",
    dashboard: "Show the Enkelt.ai demo dashboard",
    broadcast: "Show the GGWP Studio controls",
};

export function ProjectArt({ art, feature = false, inspect = false }: ArtProps) {
    const alternate = inspect && alternateViews[art];
    // Include the close-up crop in the requested width. Use one source size per
    // mark so a switch between the gallery and the spread reuses the same file.
    const sizes = feature || art === "world-cup" || art === "riddle"
        ? "(min-width: 1550px) 900px, (min-width: 1152px) 58vw, (min-width: 896px) 54vw, 111vw"
        : "(min-width: 1550px) 760px, (min-width: 752px) 50vw, 107vw";

    return (
        <div className={`art art-${art}`}>
            {art === "dashboard" && <Image className="match-dial" src={matchDial} alt="" fill unoptimized />}
            <div className="art-motion">
                {(art === "world-cup" || art === "riddle") && <LogoStage art={art} sizes={sizes} />}
                {art === "books" && (
                    <div className="book-scene">
                        <div className="source-print">
                            <Image
                                src="/art/portrait-sample.webp"
                                alt="Ditt Eventyr sample photo of a child in a striped shirt"
                                width={360}
                                height={450}
                                unoptimized
                            />
                        </div>
                        <div className="hardback">
                            <Image
                                src={hardcover}
                                alt="The same child illustrated on the cover of Paprikos magiske farger"
                                sizes="(min-width: 1550px) 465px, (min-width: 896px) 31vw, 53vw"
                            />
                        </div>
                    </div>
                )}
                {art === "dashboard" && (
                    <div className="dashboard-scene">
                        <div className="match-screen">
                            <Image
                                className="dashboard-panel"
                                src="/art/matches.webp"
                                alt="Enkelt.ai demo schedule showing a match countdown and a scrim"
                                width={1450}
                                height={588}
                                unoptimized
                            />
                            <Image className="dashboard-detail" src={countdown} alt="" unoptimized />
                        </div>
                        <div className="team-screen">
                            <Image
                                className="dashboard-panel"
                                src={team}
                                alt="Sample results and recent form for Riddle Main and Riddle Academy in the Enkelt.ai demo"
                                unoptimized
                            />
                            <Image className="dashboard-detail" src={teamForm} alt="" unoptimized />
                            <span className="result-lens" aria-hidden="true">
                                <Image src={teamForm} alt="" unoptimized />
                            </span>
                        </div>
                        <span className="label">Demo data</span>
                    </div>
                )}
                {art === "produce" && (
                    <div className="produce-scene">
                        <Image
                            src={tomatoes}
                            alt="Illustration of a ReddMaten label on an imperfect tomato for the marketplace concept"
                            fill
                            sizes={sizes}
                        />
                    </div>
                )}
                {art === "broadcast" && (
                    <div className="broadcast-scene">
                        <div className="broadcast-display">
                            <Image
                                className="broadcast-controls"
                                src={scenes}
                                alt="GGWP Studio scene controls with the studio on air"
                                unoptimized
                            />
                            <div className="broadcast-program">
                                <Image
                                    className="broadcast-caster"
                                    src={caster}
                                    alt="GGWP Studio’s virtual commentator on an illustrated broadcast monitor"
                                    unoptimized
                                />
                                <span className="broadcast-ident">
                                    <Image src={caster} alt="" unoptimized />
                                </span>
                                <Image
                                    className="broadcast-score"
                                    src="/art/studio-tie.webp"
                                    alt="GGWP demo score showing FJG and NLE tied 1-1"
                                    width={380}
                                    height={84}
                                    unoptimized
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {alternate && <ArtToggle label={alternate} />}
        </div>
    );
}
