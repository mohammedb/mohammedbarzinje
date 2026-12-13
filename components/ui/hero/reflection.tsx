// The two highlights follow the existing wire rims in the 800px photograph.
// Keep this inside the crop so the print and its light always move together.
export function Reflection() {
    return (
        <svg className="portrait-reflection" viewBox="0 0 800 800" fill="none" aria-hidden="true">
            <defs>
                <radialGradient id="wire-glint">
                    <stop stopColor="var(--ink)" />
                    <stop offset=".15" stopColor="var(--ink)" stopOpacity=".78" />
                    <stop offset=".38" stopColor="currentColor" stopOpacity=".43" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="upper-rim" href="#wire-glint" gradientUnits="userSpaceOnUse" cx="317" cy="262" r="40" />
                <radialGradient id="lower-rim" href="#wire-glint" gradientUnits="userSpaceOnUse" cx="485" cy="320" r="33" />
            </defs>
            <g strokeWidth="1.35">
                <path d="M299 302C290 269 314 258.5 337 258.5Q358 258 370 268" stroke="url(#upper-rim)" />
                <path d="M448 332C478 336 499 314 497.2 284" stroke="url(#lower-rim)" />
            </g>
            <g fill="url(#wire-glint)">
                <ellipse cx="316" cy="262" rx="19" ry="8" transform="rotate(-20 316 262)" />
                <ellipse cx="434" cy="262" rx="14" ry="7" transform="rotate(-21 434 262)" />
                <ellipse cx="486" cy="320" rx="20" ry="10" transform="rotate(-45 486 320)" />
            </g>
        </svg>
    );
}
