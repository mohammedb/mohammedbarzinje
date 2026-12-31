import Image from "next/image";
import look from "@/public/art/foldsie-look.webp";
import photo from "@/public/art/foldsie-photo.webp";

// Foldsie's own sample clothes and rainy-day look. The trench keeps its place in both pictures.
export function DailyLook({ sizes }: { sizes: string }) {
    return (
        <div className="closet-scene">
            <Image src={photo} alt="Original photo of a camel trench coat hanging on a green door" fill sizes={sizes} />
            <div className="closet-look">
                <Image
                    src={look}
                    alt="A sample Foldsie look for a rainy day with the same trench cut out beside a Breton tee, jeans, boots and a tote"
                    fill
                    sizes={sizes}
                />
                <p className="closet-key label">Sample look<span>Rain, 11°</span></p>
            </div>
        </div>
    );
}
