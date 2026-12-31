import Image from "next/image";
import { ArtToggle } from "@/components/ui/art/art-toggle";
import { Broadcast } from "@/components/ui/art/broadcast";
import { DailyLook } from "@/components/ui/art/daily-look";
import { MatchPreview } from "@/components/ui/art/match-preview";
import { TrainedBody } from "@/components/ui/art/trained-body";
import { LogoStage } from "@/components/ui/logo-stage";
import type { ProductArt } from "@/lib/profile";
import hardcover from "@/public/art/papriko-hardcover.webp";
import tomatoes from "@/public/art/tomatoes.webp";

interface ArtProps {
    art: ProductArt;
    feature?: boolean;
    inspect?: boolean;
}

const alternateViews: Partial<Record<ProductArt, string>> = {
    "world-cup": "Show the Gamers8 stage in Riyadh",
    dashboard: "Show the Orgside demo dashboard",
    closet: "Show the original photo of the trench coat",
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
            <div className="art-motion">
                {(art === "world-cup" || art === "riddle") && <LogoStage art={art} sizes={sizes} />}
                {art === "books" && (
                    <div className="book-scene">
                        <div className="source-print">
                            <Image
                                src="/art/portrait-sample.webp"
                                alt="Ditt Eventyr sample photo of a child in a striped shirt"
                                width={1800}
                                height={2250}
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
                {art === "dashboard" && <MatchPreview />}
                {art === "closet" && <DailyLook sizes={sizes} />}
                {art === "body" && <TrainedBody />}
                {art === "produce" && (
                    <div className="produce-scene">
                        <Image
                            src={tomatoes}
                            alt="ReddMaten marketplace concept. A tag on an imperfect tomato shows a sample listing from a local Norwegian grower, 500 g for 18 kr."
                            fill
                            sizes={sizes}
                        />
                    </div>
                )}
                {art === "broadcast" && <Broadcast />}
            </div>
            {alternate && <ArtToggle label={alternate} />}
        </div>
    );
}
