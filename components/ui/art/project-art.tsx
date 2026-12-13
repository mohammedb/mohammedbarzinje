import Image from "next/image";
import { LogoStage } from "@/components/ui/logo-stage";
import type { ProductArt } from "@/lib/profile";

interface ArtProps {
    art: ProductArt;
    feature?: boolean;
}

export function ProjectArt({ art, feature = false }: ArtProps) {
    const sizes = feature
        ? "(min-width: 1500px) 830px, (min-width: 900px) 54vw, 100vw"
        : "(min-width: 1500px) 680px, (min-width: 720px) 46vw, 100vw";

    return (
        <div className={`art art-${art}`}>
            <div className="art-motion">
                {(art === "world-cup" || art === "riddle") && <LogoStage art={art} sizes={sizes} />}
                {art === "books" && (
                    <div className="book-scene">
                        <div className="source-print">
                            <Image src="/art/portrait-sample.webp" alt="Ditt Eventyr sample photo" width={360} height={450} unoptimized />
                        </div>
                        <div className="hardback">
                            <Image
                                src="/art/papriko.webp"
                                alt="The same child illustrated on the cover of Paprikos magiske farger"
                                width={940}
                                height={940}
                                sizes="(min-width: 900px) 29vw, 57vw"
                            />
                        </div>
                    </div>
                )}
                {art === "dashboard" && (
                    <div className="dashboard-scene">
                        <Image className="match-screen" src="/art/matches.webp" alt="Enkelt.ai demo schedule showing a match countdown and a scrim" width={1450} height={588} unoptimized />
                        <Image className="team-screen" src="/art/team.webp" alt="Sample team results in the esports dashboard" width={890} height={518} unoptimized />
                        <span className="label">Demo data</span>
                    </div>
                )}
                {art === "produce" && (
                    <div className="produce-scene">
                        <Image src="/art/tomatoes.webp" alt="Still life illustration of imperfect tomatoes for the ReddMaten concept" fill sizes={sizes} />
                        <div className="produce-sticker">
                            <Image src="/art/reddmaten-wordmark.webp" alt="ReddMaten" width={270} height={89} unoptimized />
                        </div>
                    </div>
                )}
                {art === "broadcast" && (
                    <div className="broadcast-scene">
                        <Image
                            className="broadcast-controls"
                            src="/art/control-room.webp"
                            alt="GGWP Studio scene controls with the studio on air"
                            width={2400}
                            height={1500}
                            sizes="(min-width: 1500px) 1150px, (min-width: 752px) 74vw, 210vw"
                        />
                        <div className="broadcast-program">
                            <Image className="broadcast-caster" src="/art/studio-caster.webp" alt="GGWP Studio virtual commentator wearing a headset" width={1280} height={720} unoptimized />
                            <div className="broadcast-score">
                                <Image src="/art/studio-result.webp" alt="GGWP demo score showing FJG and NLE tied 1-1" width={1280} height={720} unoptimized />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
