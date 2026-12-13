import { cn } from "@/lib/utils";

// One aperture, with a longer stroke at the selected position.
export function BrandMark({ className, size = 36, color = "currentColor" }: { className?: string; size?: number; color?: string }) {
    return (
        <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className={cn("brand-mark", className)}>
            {Array.from({ length: 24 }, (_, i) => (
                <path
                    key={i}
                    d={i === 3 ? "M20 0v20" : "M20 1v10"}
                    transform={`rotate(${i * 15} 20 20)`}
                    stroke={color}
                    strokeWidth={i === 3 ? 3 : 2.16}
                />
            ))}
        </svg>
    );
}
