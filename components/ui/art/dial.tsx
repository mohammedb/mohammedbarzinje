import { cn } from "@/lib/utils";

// The index follows the selected role while the two rings turn with the cover.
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
