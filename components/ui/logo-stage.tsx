import Image from "next/image";

// Original renders made with the real marks. Neither image depicts an award or merchandise.
const marks = {
    "world-cup": {
        src: "/art/world-cup.webp",
        alt: "Illustration of the Esports World Cup wordmark on a gold dial engraved with Gamers8, Riyadh and 2023-2024",
    },
    riddle: {
        src: "/art/riddle.webp",
        alt: "Illustration of the Riddle Esports crest on woven black fabric",
    },
};

export function LogoStage({ art, sizes }: { art: keyof typeof marks; sizes: string }) {
    const { src, alt } = marks[art];
    return (
        <div className="embossed">
            <Image src={src} alt={alt} fill sizes={sizes} />
        </div>
    );
}
