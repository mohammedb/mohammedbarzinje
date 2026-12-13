import { BrandMark } from "@/components/ui/brand-mark";

// ImageResponse runs outside the site stylesheet, so the two print colors are explicit.
export function IconPlate({ width }: { width: number }) {
    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#101110",
            }}
        >
            <BrandMark size={Math.round(width * 0.78)} color="#ccfa50" />
        </div>
    );
}
