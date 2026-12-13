"use client";

export function CookieBanner() {
    const choose = (accept: boolean) => {
        try {
            localStorage.setItem("cookie-consent", String(accept));
        } catch {
            // A blocked storage API must never trap the visitor behind this notice.
        }
        document.documentElement.removeAttribute("data-cookie-choice");
    };

    return (
        <aside className="cookie-banner" aria-label="Cookie consent">
            <div className="wrap">
                <p className="note" id="cookie-description">
                    <span className="label">Cookies / EU GDPR</span>{" "}
                    Performance and analytics cookies only. No third-party tracking.
                </p>
                <div className="cookie-actions" role="group" aria-label="Cookie choices" aria-describedby="cookie-description">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => choose(false)}>Decline</button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => choose(true)}>Accept</button>
                </div>
            </div>
        </aside>
    );
}
