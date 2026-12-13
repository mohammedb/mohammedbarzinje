import Image from "next/image";
import { LogoStage } from "@/components/ui/logo-stage";
import type { ProductArt } from "@/lib/profile";
import hardcover from "@/public/art/papriko-hardcover.webp";
import team from "@/public/art/team.webp";
import tomatoes from "@/public/art/tomatoes.webp";

interface ArtProps {
    art: ProductArt;
    feature?: boolean;
}

export function ProjectArt({ art, feature = false }: ArtProps) {
    // Include the close-up crop in the requested width. Use one source size per
    // mark so a switch between the gallery and the spread reuses the same file.
    const sizes = feature || art === "world-cup" || art === "riddle"
        ? "(min-width: 1550px) 900px, (min-width: 1152px) 58vw, (min-width: 896px) 54vw, 111vw"
        : "(min-width: 1550px) 760px, (min-width: 752px) 50vw, 107vw";

    return (
        <div className={`art art-${art}`}>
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
                        <Image
                            className="match-screen"
                            src="/art/matches.webp"
                            alt="Enkelt.ai demo schedule showing a match countdown and a scrim"
                            width={1450}
                            height={588}
                            unoptimized
                        />
                        <div className="team-frame">
                            <Image
                                className="team-screen"
                                src={team}
                                alt="Sample team results in the Enkelt.ai dashboard"
                                unoptimized
                            />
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
                        <Image
                            className="broadcast-controls"
                            src="/art/control-room.webp"
                            alt="GGWP Studio scene controls with the studio on air"
                            width={2400}
                            height={1500}
                            sizes="(min-width: 1500px) 1150px, (min-width: 752px) 74vw, 210vw"
                        />
                        <div className="broadcast-program">
                            <Image
                                className="broadcast-caster"
                                src="/art/studio-caster.webp"
                                alt="GGWP Studio virtual commentator wearing a headset"
                                width={1280}
                                height={720}
                                unoptimized
                            />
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
                )}
            </div>
        </div>
    );
}
