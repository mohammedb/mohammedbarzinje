"use client";

import { useRef } from "react";
import { CONFIGS, type ConfigId } from "@/lib/config";
import { setConfig, useConfig } from "@/lib/hooks/use-config";
import { configurations } from "@/lib/profile";
import { cn } from "@/lib/utils";

interface ConfigSwitchProps {
    labelledBy: string;
    size?: "md" | "sm";
    className?: string;
    anchorId?: string;
}

// CSS sets the selector's position from data-config before hydration.
export function ConfigSwitch({ labelledBy, size = "md", className, anchorId }: ConfigSwitchProps) {
    const active = useConfig();
    const buttons = useRef<(HTMLButtonElement | null)[]>([]);

    const select = (id: ConfigId, focus = false) => {
        const button = buttons.current[CONFIGS.indexOf(id)];
        if (id !== active) {
            // The gallery can change height. Keep the current chapter in place
            // under the menu, or the inline switch under the pointer.
            const anchor = anchorId ? document.getElementById(anchorId) : button;
            const top = anchor?.getBoundingClientRect().top;
            setConfig(id);
            if (anchor && top !== undefined) {
                // WebKit can apply native scroll anchoring after the first
                // layout read. Correct only the distance left before paint.
                requestAnimationFrame(() => {
                    if (!anchor.isConnected || document.documentElement.dataset.config !== id) return;
                    const delta = anchor.getBoundingClientRect().top - top;
                    if (Math.abs(delta) >= 1) window.scrollBy({ top: Math.round(delta), behavior: "instant" });
                });
            }
        }
        if (focus) button?.focus();
    };

    const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
        const last = CONFIGS.length - 1;
        const keys: Record<string, number> = {
            ArrowRight: index === last ? 0 : index + 1,
            ArrowDown: index === last ? 0 : index + 1,
            ArrowLeft: index === 0 ? last : index - 1,
            ArrowUp: index === 0 ? last : index - 1,
            Home: 0,
            End: last,
        };
        const next = keys[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(CONFIGS[next], true);
    };

    return (
        <div role="radiogroup" aria-labelledby={labelledBy} className={cn("config", size === "sm" && "config-small", className)}>
            <span aria-hidden="true" className="config-index" />
            {CONFIGS.map((id, index) => (
                <button
                    key={id}
                    ref={(element) => { buttons.current[index] = element; }}
                    type="button"
                    role="radio"
                    aria-checked={id === active}
                    tabIndex={id === active ? 0 : -1}
                    data-seg={id}
                    onClick={() => select(id)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className="cfg-seg"
                >
                    {configurations[id].label}
                </button>
            ))}
        </div>
    );
}
