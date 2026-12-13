"use client";

import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Copy, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ActionDock } from "@/components/ui/action-dock";
import { BrandMark } from "@/components/ui/brand-mark";
import { ConfigSwitch } from "@/components/ui/config-switch";
import { ProfileLink } from "@/components/ui/nav/profile-link";
import { copyText } from "@/components/ui/toast";
import { profile } from "@/lib/profile";

const links = [
    { label: "Highlights", id: "highlights" },
    { label: "Work", id: "work" },
    { label: "Experience", id: "experience" },
    { label: "Specs", id: "specs" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
];

function SectionLink({
    id,
    onHome,
    ...props
}: { id: string; onHome: boolean } & Omit<React.ComponentProps<"a">, "href">) {
    return onHome ? <a href={`#${id}`} {...props} /> : <ProfileLink section={id} {...props} />;
}

export function Navbar() {
    const onHome = usePathname() === "/";
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const [current, setCurrent] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const [showCV, setShowCV] = useState(!onHome);

    useEffect(() => {
        const menu = dialog.current;
        const desktop = window.matchMedia("(min-width: 64rem)");
        const closeOnDesktop = () => { if (desktop.matches) menu?.close(); };
        const actions = document.getElementById("hero-actions");
        const header = document.querySelector<HTMLElement>(".site-header");
        const sections = links.map(({ id }) => document.getElementById(id)).filter((s) => s !== null);
        let frame = 0;
        const read = () => {
            frame = 0;
            const line = Math.min(window.innerHeight * 0.35, 300);
            const bottom = Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 2;
            const section = sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1);
            const active = onHome && bottom ? "contact" : section?.id ?? "";
            const inline = actions?.getBoundingClientRect();
            const cvInView = inline && inline.bottom > (header?.offsetHeight ?? 0) && inline.top < window.innerHeight - 24;
            setScrolled(window.scrollY > 8);
            setCurrent(active);
            setShowCV(!cvInView && active !== "contact");
        };
        const update = () => { if (!frame) frame = requestAnimationFrame(read); };
        const resize = new ResizeObserver(update);
        resize.observe(document.body);
        update();
        desktop.addEventListener("change", closeOnDesktop);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            resize.disconnect();
            desktop.removeEventListener("change", closeOnDesktop);
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
            cancelAnimationFrame(frame);
        };
    }, [onHome]);

    const close = () => dialog.current?.close();

    return (
        <header className="site-header" data-scrolled={scrolled}>
            <a href="#main" className="skip">Skip to content</a>
            <nav className="wrap main-nav" aria-label="Main">
                <SectionLink id="top" onHome={onHome} className="wordmark" aria-label={`${profile.name}, home`}>
                    <BrandMark />
                    {profile.name}
                </SectionLink>
                <ul className="nav-list">
                    {links.slice(0, -1).map(({ label, id }) => (
                        <li key={id}>
                            <SectionLink id={id} onHome={onHome} aria-current={id === current ? "location" : undefined}>
                                {label}
                            </SectionLink>
                        </li>
                    ))}
                </ul>
                <div className="nav-actions">
                    <ActionDock visible={showCV} />
                    <SectionLink id="contact" onHome={onHome} className="text-link nav-contact" aria-current={current === "contact" ? "location" : undefined}>
                        Contact <ArrowDownRight size={17} aria-hidden="true" />
                    </SectionLink>
                    <button
                        type="button"
                        aria-label="Open menu"
                        aria-expanded={open}
                        aria-haspopup="dialog"
                        aria-controls="mobile-menu"
                        className="menu-trigger"
                        onClick={() => { dialog.current?.showModal(); setOpen(true); }}
                    >
                        <svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
                            <path d="M0 6h26M6 14h20" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                    </button>
                </div>
            </nav>
            <dialog
                id="mobile-menu"
                ref={dialog}
                className="nav-sheet"
                aria-label="Site navigation"
                data-lenis-prevent=""
                onClose={() => setOpen(false)}
            >
                <div className="wrap menu-content">
                    <div className="menu-top">
                        <SectionLink id="top" onHome={onHome} className="wordmark" onClick={close}>
                            <BrandMark />
                            {profile.name}
                        </SectionLink>
                        <button className="menu-trigger" type="button" aria-label="Close menu" onClick={close}>
                            <X size={30} strokeWidth={1.5} aria-hidden="true" />
                        </button>
                    </div>
                    <nav aria-label="Site sections">
                        {links.map(({ label, id }, i) => (
                            <SectionLink key={id} onHome={onHome} id={id} onClick={close} aria-current={id === current ? "location" : undefined}>
                                <span className="label" aria-hidden="true">0{i + 1}</span>
                                {label}
                                <ArrowDownRight aria-hidden="true" />
                            </SectionLink>
                        ))}
                        <Link href="/case-studies" onClick={close}>
                            <span className="label" aria-hidden="true">07</span>
                            Case studies
                            <ArrowRight aria-hidden="true" />
                        </Link>
                    </nav>
                    {onHome && (
                        <div className="menu-role">
                            <p className="label" id="menu-role-label">Show highlights for</p>
                            <ConfigSwitch labelledBy="menu-role-label" size="sm" />
                        </div>
                    )}
                    <div className="menu-bottom">
                        <a href={profile.cv} download={profile.cvFileName} className="btn btn-primary">
                            Download CV <ArrowDown size={18} aria-hidden="true" />
                        </a>
                        <a className="text-link" href={`mailto:${profile.email}`}>Email me <ArrowUpRight aria-hidden="true" /></a>
                        <button type="button" className="text-link" onClick={() => copyText(profile.email, "Email copied")}>
                            Copy email <Copy aria-hidden="true" />
                        </button>
                        <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                            LinkedIn <ArrowUpRight aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </dialog>
        </header>
    );
}
