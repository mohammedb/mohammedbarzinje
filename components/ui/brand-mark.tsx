import { cn } from "@/lib/utils";

// Each blade spans one division on the portrait dial. Shorten the two beside
// the index so the point still reads at navigation size.
const blade = "M18.38 .85h3.24L20.78 11h-1.56Z";
const shoulder = "M18.38 .85h3.24L21.16 6.05h-2.32Z";
const hand = "M17.9 0h4.2v17.2L20 20l-2.1-2.8Z M20 2.2a1 1 0 1 1 0 2a1 1 0 1 1 0-2Z";

export function BrandMark({ className, size = 36, color = "currentColor" }: { className?: string; size?: number; color?: string }) {
    return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" fill={color} className={cn("brand-mark", className)}>
            {Array.from({ length: 24 }, (_, i) => (
                <path
                    key={i}
                    d={i === 3 ? hand : i === 2 || i === 4 ? shoulder : blade}
                    transform={`rotate(${i * 15} 20 20)`}
                    fillRule="evenodd"
                />
            ))}
        </svg>
    );
}
