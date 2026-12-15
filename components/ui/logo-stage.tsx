import Image from "next/image";
import worldCup from "@/public/art/world-cup.webp";
import riyadh from "@/public/art/riyadh-stage.webp";
import riddle from "@/public/art/riddle.webp";

// Original renders made with the real marks. Neither image depicts an award or merchandise.
const marks = {
    "world-cup": {
        src: worldCup,
        alt: "Gamers8 and the Esports World Cup, Riyadh, 2023-2024. Four groups of seven gold marks illustrate being on site within four weeks.",
    },
    riddle: {
        src: riddle,
        alt: "Illustration of the Riddle Esports crest embroidered in lime thread on black fabric",
    },
};

export function LogoStage({ art, sizes }: { art: keyof typeof marks; sizes: string }) {
    const { src, alt } = marks[art];
    return (
        <>
            <div className="embossed">
                <Image src={src} alt={alt} fill sizes={sizes} />
            </div>
            {art === "world-cup" && (
                <Image
                    className="festival-stage"
                    src={riyadh}
                    alt="Illustration of the Gamers8 stage in Riyadh for the 2023 grand final between M80 and Team BDS"
                    fill
                    sizes={sizes}
                />
            )}
        </>
    );
}
