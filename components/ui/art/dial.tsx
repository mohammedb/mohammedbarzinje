import { cn } from "@/lib/utils";

// The outer index stays still while the graduation rotates behind it.
export function Dial({ className }: { className?: string }) {
    return (
        <span className={cn("dial", className)} aria-hidden="true">
            <span className="dial-rotor">
                <span className="dial-face" />
                <span className="dial-rim" />
            </span>
        </span>
    );
}
