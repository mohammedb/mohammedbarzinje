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
                <path id="left-wire" d="M299 302C290 269 314 258.5 337 258.5Q358 258 370 268Q376 273 379 282" />
                <path id="right-wire" d="M415 282Q423 258 453 258.5C480 258 495 266 497.2 284C499 314 478 336 448 332" />
            </defs>
            <g strokeWidth="1.35">
                <use href="#left-wire" stroke="url(#upper-rim)" />
                <use href="#right-wire" stroke="url(#lower-rim)" />
            </g>
            <g className="wire-glow" fill="url(#wire-glint)">
                <ellipse cx="316" cy="262" rx="19" ry="8" transform="rotate(-20 316 262)" />
                <ellipse cx="434" cy="262" rx="14" ry="7" transform="rotate(-21 434 262)" />
                <ellipse cx="486" cy="320" rx="20" ry="10" transform="rotate(-45 486 320)" />
            </g>
            <g className="wire-pass" fill="url(#wire-glint)">
                <ellipse rx="19" ry="5" opacity="0" />
                <ellipse rx="20" ry="5" opacity="0" />
            </g>
        </svg>
    );
}
