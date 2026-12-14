"use client";

import { ArrowDownRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ActionDock } from "@/components/ui/action-dock";
import { BrandMark } from "@/components/ui/brand-mark";
import { ChapterScale } from "@/components/ui/nav/chapter-scale";
import { MenuTools } from "@/components/ui/nav/menu-tools";
import { ProfileLink } from "@/components/ui/nav/profile-link";
import { profile } from "@/lib/profile";

const links = [
    { label: "Highlights", id: "highlights" },
    { label: "Work", id: "work" },
    { label: "Experience", id: "experience" },
    { label: "Specs", id: "specs" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
];

function readingLine() {
    return Math.min(window.innerHeight * 0.35, 300);
}

// Rotation can put two projects side by side or move the dial out of
// the timeline. Keep the item at the reading line, even when the tablet
// switches navigation modes and the dialog closes during the resize.
function readingPlace(line: number, bottom: boolean) {
    if (window.scrollY <= 0) return null;
    if (bottom) return () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    // The right half of the timeline holds the jobs, clear of the sticky dial.
    const hit = document.elementFromPoint(window.innerWidth * 0.6, line);
    let block = hit?.closest<HTMLElement>(
        ".product-caption, .gallery-item, .history > li, .skills > div, " +
        ".spec-detail, .answer, .case-card, main section, main header"
    );
    // The visible answer can move several rows down when a wide index
    // becomes a stack of questions. Keep that answer in the reading area.
    if (block?.matches(".questions")) {
        const answer = block.querySelector<HTMLElement>('.answer[role="tabpanel"][data-selected="true"]');
        if (answer && answer.getBoundingClientRect().top < window.innerHeight * .65) block = answer;
    }
    // A stretched title also receives taps on the image above its caption.
    const item = block?.matches(".product-caption") && block.getBoundingClientRect().top > line
        ? block.closest<HTMLElement>(".gallery-item")
        : block;
    if (!item) return null;
    const before = item.getBoundingClientRect();
    const progress = (line - before.top) / before.height;
    return (nextLine: number) => {
        if (!item.isConnected) return;
        const { top, height } = item.getBoundingClientRect();
        if (!height) return;
        const target = before.top < 0 ? nextLine - progress * height : Math.min(before.top, nextLine - 1);
        const delta = Math.round(top - target);
        if (delta) window.scrollBy({ top: delta, behavior: "instant" });
    };
}

function SectionLink({
    id,
    onHome,
    ...props
}: { id: string; onHome: boolean } & Omit<React.ComponentProps<"a">, "href">) {
    return onHome ? <a href={`#${id}`} {...props} /> : <ProfileLink section={id} {...props} />;
}

function Wordmark({ onHome, onClick }: { onHome: boolean; onClick?: () => void }) {
    return (
        <SectionLink id="top" onHome={onHome} className="wordmark" aria-label={`${profile.name}, home`} onClick={onClick}>
            <BrandMark />
            <span>{profile.name}</span>
        </SectionLink>
    );
}

// Listen on the dialog itself so the manual copy portal participates too.
// WebKit may otherwise skip links and buttons when tabbing from a field.
function cycleFocus(this: HTMLDialogElement, event: KeyboardEvent) {
    if (event.key !== "Tab" || event.altKey || event.metaKey || event.ctrlKey) return;
    const controls = Array.from(this.querySelectorAll<HTMLElement>("a[href], button, textarea"))
        .filter((element) => element.tabIndex >= 0 && !element.matches(":disabled") && element.getClientRects().length);
    const index = controls.findIndex((element) => element === event.target);
    const next = controls[index + (event.shiftKey ? -1 : 1)];
    event.preventDefault();
    (next ?? (event.shiftKey ? controls.at(-1) : controls[0]))?.focus();
}

export function Navbar() {
    const path = usePathname();
    const onHome = path === "/";
    const dialog = useRef<HTMLDialogElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    // Skip the offscreen dial and artwork on first paint. Once opened,
    // keep them mounted through the exit transition and subsequent visits.
    const [menuState, setMenuState] = useState<"idle" | "open" | "closed">("idle");
    const [current, setCurrent] = useState("");
    const chapter = links.findIndex(({ id }) => id === current) + 1;
    const [scrolled, setScrolled] = useState(false);
    const [showCV, setShowCV] = useState(!onHome);

    useEffect(() => {
        const menu = dialog.current;
        const header = menu?.closest("header");
        const trigger = header?.querySelector<HTMLButtonElement>(".main-nav .menu-trigger");
        const downloads = Array.from(document.querySelectorAll("main a[download], footer a[download]"));
        const sections = links.map(({ id }) => document.getElementById(id)).filter((s) => s !== null);
        const compact = window.matchMedia("(any-pointer: coarse), (max-width: 63.99rem)");
        let restore: ReturnType<typeof readingPlace> = null;
        let width = window.innerWidth;
        let lastY = -1;
        let frame = 0;
        let settling = 0;
        const read = () => {
            frame = 0;
            const line = readingLine();
            if (width !== window.innerWidth && restore) {
                restore(line);
                // WebKit may finish native scroll anchoring one frame after
                // laying out the new columns. Only correct the residual.
                cancelAnimationFrame(settling);
                settling = requestAnimationFrame(() => {
                    restore?.(readingLine());
                    lastY = window.scrollY;
                    settling = 0;
                });
            }
            width = window.innerWidth;
            const bottom = Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2;
            if (window.scrollY !== lastY && !settling) {
                if (!compact.matches) restore = null;
                else if (!document.querySelector("dialog[open]")) restore = readingPlace(line, bottom);
            }
            lastY = window.scrollY;
            const section = sections.findLast((s) => s.getBoundingClientRect().top <= line);
            const active = onHome && bottom ? "contact" : section?.id ?? "";
            const edge = header?.offsetHeight ?? 0;
            const cvInView = downloads.some((link) => {
                const { top, bottom, height } = link.getBoundingClientRect();
                const exposed = Math.min(bottom, window.innerHeight) - Math.max(top, edge);
                return height > 0 && exposed >= Math.min(height, 44);
            });
            setScrolled(window.scrollY > 8);
            setCurrent(active);
            setShowCV(!cvInView);
        };
        const update = () => { if (!frame) frame = requestAnimationFrame(read); };
        const resize = new ResizeObserver(() => {
            // Text size and available width both affect which layout fits.
            if (menu?.open && !trigger?.getClientRects().length) {
                menu.close();
                header?.querySelector<HTMLElement>(".main-nav .wordmark")?.focus({ preventScroll: true });
            }
            update();
        });
        resize.observe(document.body);
        if (trigger) resize.observe(trigger);
        menu?.addEventListener("keydown", cycleFocus);
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            resize.disconnect();
            menu?.removeEventListener("keydown", cycleFocus);
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
            cancelAnimationFrame(settling);
            cancelAnimationFrame(frame);
        };
    }, [onHome]);

    const close = () => dialog.current?.close();
    const show = (event: React.MouseEvent<HTMLButtonElement>) => {
        const menu = dialog.current;
        if (!menu) return;
        event.currentTarget.focus({ preventScroll: true });
        menu.showModal();
        menu.scrollTop = 0;
        closeButton.current?.focus({ preventScroll: true });
        setMenuState("open");
    };

    return (
        <header className="site-header" data-scrolled={scrolled} style={{ "--nav-chapter": chapter } as CSSProperties}>
            <a href="#main" className="skip btn btn-primary btn-sm">Skip to content</a>
            <nav className="wrap main-nav" aria-label="Main">
                <Wordmark onHome={onHome} />
                <ul className="nav-list">
                    {links.slice(0, -1).map(({ label, id }, index) => (
                        <li key={id}>
                            <SectionLink id={id} onHome={onHome} aria-current={id === current ? "location" : undefined}>
                                <span aria-hidden="true" className="nav-number">0{index + 1}</span>
                                {label}
                            </SectionLink>
                        </li>
                    ))}
                </ul>
                <div className="nav-actions">
                    <ActionDock visible={showCV} />
                    <SectionLink id="contact" onHome={onHome} className="text-link nav-contact" aria-current={current === "contact" ? "location" : undefined}>
                        Contact
                        <span className="nav-arrow" aria-hidden="true"><ArrowDownRight size={17} /></span>
                    </SectionLink>
                    <button
                        type="button"
                        aria-label="Open menu"
                        aria-expanded={menuState === "open"}
                        aria-haspopup="dialog"
                        aria-controls="mobile-menu"
                        className="menu-trigger"
                        onClick={show}
                    >
                        <span className="menu-caption">Menu</span>
                        <span className="menu-lines" aria-hidden="true" />
                    </button>
                </div>
            </nav>
            <dialog
                id="mobile-menu"
                ref={dialog}
                className="nav-sheet"
                aria-label="Site navigation"
                data-lenis-prevent=""
                onClose={(event) => { if (!event.currentTarget.open) setMenuState("closed"); }}
            >
                <div className="wrap menu-content">
                    <div className="menu-top">
                        <Wordmark onHome={onHome} onClick={close} />
                        <button ref={closeButton} className="menu-trigger" type="button" aria-label="Close menu" onClick={close}>
                            <span className="menu-caption">Close</span>
                            <span className="menu-lines" aria-hidden="true" />
                        </button>
                    </div>
                    {menuState !== "idle" && (
                        <>
                            <nav className="menu-index" aria-label="Site sections">
                                <span className="menu-wheel" aria-hidden="true"><span className="dial-face" /></span>
                                {links.map(({ label, id }, i) => (
                                    <SectionLink
                                        key={id}
                                        className="menu-chapter"
                                        onHome={onHome}
                                        id={id}
                                        onClick={close}
                                        aria-current={id === current ? "location" : undefined}
                                    >
                                        <span className="chapter-name">{label}</span>
                                        <ChapterScale index={i} current={id === current} />
                                    </SectionLink>
                                ))}
                                <Link
                                    href="/case-studies"
                                    className="menu-cases text-link"
                                    onClick={close}
                                    aria-current={path === "/case-studies" ? "page" : undefined}
                                >
                                    Case studies <ArrowRight aria-hidden="true" />
                                </Link>
                            </nav>
                            <MenuTools close={close} chapter={onHome ? current : null} />
                        </>
                    )}
                </div>
            </dialog>
        </header>
    );
}
