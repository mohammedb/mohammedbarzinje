// The lens outlines are in the photograph's 800px coordinate system.
// A single reflection passes behind both wire rims, clear of the bridge.
export function Reflection() {
    return (
        <svg className="portrait-reflection" viewBox="0 0 800 800" fill="none" aria-hidden="true">
            <defs>
                {/* A single unsharp mask for the whole print. Keep its radius
                    proportional to the 800px source at every display density. */}
                <filter id="portrait-detail" primitiveUnits="objectBoundingBox"
                    x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                    <feGaussianBlur stdDeviation=".00108" result="soft" />
                    <feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.66" k3="-.66" />
                </filter>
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
                <clipPath id="spectacle-lenses">
                    <path d="M298 286C298 267 316 259 338 259S379 265 379 286C379 314 360 333 338 333S298 316 298 286Z" />
                    <path d="M415 286C416 269 430 259 454 259S497 265 497 286C497 313 480 332 455 332S415 312 415 286Z" />
                </clipPath>
                <linearGradient id="lens-light" x1="0" y1=".32" x2="1" y2=".68">
                    <stop stopColor="currentColor" stopOpacity="0" />
                    <stop offset=".37" stopColor="currentColor" stopOpacity=".16" />
                    <stop offset=".59" stopColor="var(--ink)" stopOpacity=".4" />
                    <stop offset=".62" stopColor="var(--ink)" stopOpacity=".62" />
                    <stop offset=".66" stopColor="currentColor" stopOpacity=".14" />
                    <stop offset=".84" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
            </defs>
            <g clipPath="url(#spectacle-lenses)">
                <rect className="lens-pass" x="345" y="250" width="104" height="90" fill="url(#lens-light)" opacity="0" />
            </g>
            <g strokeWidth="1.35">
                <use href="#left-wire" stroke="url(#upper-rim)" />
                <use href="#right-wire" stroke="url(#lower-rim)" />
            </g>
            <g className="wire-glow" fill="url(#wire-glint)">
                <ellipse cx="316" cy="262" rx="19" ry="8" transform="rotate(-20 316 262)" />
                <ellipse cx="434" cy="262" rx="14" ry="7" transform="rotate(-21 434 262)" />
                <ellipse cx="486" cy="320" rx="20" ry="10" transform="rotate(-45 486 320)" />
            </g>
        </svg>
    );
}
