// Single source of truth for everything the landing page says about Mohammed.
// The JSON-LD in app/page.tsx reads from here too, so visible copy and structured data stay in sync.
// House style: no em or en dashes in visible copy (use "2023-24", "27-1").

import { DEFAULT_CONFIG, type ConfigId } from "@/lib/config";

// Base for every absolute URL. Vercel redirects the bare domain to www, so canonical URLs use www.
export const SITE_URL = "https://www.barzinje.com";

// Last real change to the landing-page copy. The sitemap's lastmod for the homepage reads it, so bump it with the copy.
export const PROFILE_UPDATED = "2026-12-31";

export const profile = {
    name: "Mohammed Barzinje",
    role: "Senior Product Manager",
    location: "Sarpsborg, Norway",
    timeZone: "CET (UTC+1)",
    email: "mohammedbarzinje@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohammed-barzinje-9237b5a5/",
    linkedinShort: "linkedin.com/in/mohammed-barzinje-9237b5a5",
    cv: "/Resume.pdf",
    cvFileName: "Mohammed-Barzinje-CV.pdf",
    portrait: "/meg2.png",
} as const;

export interface Configuration {
    /** Label on the configuration switch */
    label: string;
    role: string;
    /** Hero subline, 20 words max */
    pitch: string;
    lookingFor: string;
    /** The expertise this configuration puts first */
    highlightsIntro: string;
    /** The introduction leads the hiring preview and the copied brief. */
    summary: string;
    /** Supporting experience included with the introduction in the full brief. */
    background: string;
}

export const configurations: Record<ConfigId, Configuration> = {
    pm: {
        label: "Senior PM",
        role: "Senior Product Manager",
        pitch: "Senior Product Manager and founder with ten years of launches, from the Esports World Cup to AI-personalized children's books.",
        lookingFor: "Senior Product Manager roles",
        highlightsIntro: "Roadmaps, requirements and delivery at festival scale.",
        summary:
            "Mohammed helped shape the roadmap for Gamers8, now the Esports World Cup. Within four weeks of joining ESL FACEIT Group, he was managing events in Riyadh.",
        background:
            "His work as Senior Product Manager there included product requirements and workflows. He has spent 10+ years building products, teams and brands.\n\nHe founded Orgside, a live B2B SaaS product he built end to end with Claude Code. He is also technical co-founder of Ditt Eventyr, which makes AI-personalized children's books.",
    },
    lead: {
        label: "Product Lead",
        role: "Product Lead",
        pitch: "Product leader who builds from zero: ten years running Riddle Esports, now founder of Orgside and co-founder of Ditt Eventyr.",
        lookingFor: "Product Lead and Head of Product roles",
        highlightsIntro: "Organizations and products built from zero.",
        summary:
            "Mohammed founded and ran Riddle Esports for ten years, leading up to 30 players and staff. The team won five national titles and qualified for EU Masters.",
        background:
            "Riddle went 27-1 across three seasons. As Senior Product Manager at ESL FACEIT Group, Mohammed worked on Gamers8 and the Esports World Cup.\n\nHe is founder and Product Manager of Orgside, a live B2B SaaS product, and technical co-founder of Ditt Eventyr. He also founded ReddMaten, a marketplace concept.",
    },
    ai: {
        label: "AI product",
        role: "AI Product & Automation",
        pitch: "AI product builder: AI-personalized books at Ditt Eventyr, AI agents at ThePitch, and products shipped with Claude Code.",
        lookingFor: "AI product and automation roles",
        highlightsIntro: "AI pipelines and automation running in production.",
        summary:
            "At Ditt Eventyr, one photo makes a child the hero of a hardcover book. As technical co-founder, Mohammed built the AI illustration pipeline.",
        background:
            "The illustrations carry the child's face through a personalized story printed in Norway. With Claude Code, Mohammed also built GGWP Studio and Orgside, a live B2B SaaS product for esports teams.\n\nAt ThePitch AS, he put AI agents into daily operations and built internal tools including a contract builder. He was previously Senior Product Manager at ESL FACEIT Group.",
    },
};

/** Plain-text summary a recruiter can paste straight into an email or ATS note. */
export function hiringSummary(id: ConfigId): string {
    const config = configurations[id];
    const portfolio = id === DEFAULT_CONFIG ? SITE_URL : `${SITE_URL}/?for=${id}`;

    return [
        profile.name,
        `${config.role}, ${profile.location}`,
        "",
        config.summary,
        "",
        config.background,
        "",
        `Looking for: ${config.lookingFor}`,
        "Availability: short notice",
        "Ventures: Four founded or co-founded since 2015",
        "Languages: Norwegian, Kurdish, English, German, Arabic",
        "",
        `Email: ${profile.email}`,
        `LinkedIn: ${profile.linkedinShort}`,
        `Portfolio: ${portfolio}`,
    ].join("\n");
}

export interface Img {
    src: string;
    alt: string;
}

export interface Logo extends Img {
    width: number;
    height: number;
}

const ewcLogo: Logo = { src: "/logos/ewc.png", alt: "Esports World Cup", width: 1024, height: 300 };

export const careerTotals = [
    { value: "10+", unit: "years", label: "since 2015" },
    { value: "4", unit: "ventures", label: "founded or co-founded" },
    { value: "5", unit: "languages", label: "NO, KU, EN, DE, AR" },
] as const;

export interface Highlight {
    org: string;
    meta: string;
    title: string;
    body: string;
    outcome: string;
    stats?: { value: string; label: string }[];
    lineup: string;
}

export const riddleRecord = { wins: 27, losses: 1, span: "Three seasons" } as const;
export const matchRecord = `${riddleRecord.wins}-${riddleRecord.losses}`;
export const orgsideTools = 10;

export const highlights: Record<ConfigId, Highlight> = {
    pm: {
        org: "ESL FACEIT Group",
        meta: "Senior Product Manager, 2023-24",
        outcome: "On site in Riyadh within four weeks.",
        title: "Product for the world's largest esports festivals.",
        body: "Product requirements, workflows and roadmap for the Gamers8 ecosystem that became the Esports World Cup. On site in Riyadh within four weeks of joining.",
        lineup: "From founding Riddle Esports to building AI products, here’s what I’ve shipped and what’s in development.",
    },
    lead: {
        org: "Riddle Esports",
        meta: "Founder & General Manager, 2015-25",
        outcome: "Five national titles and a 27-1 run.",
        title: "Built a championship organization from zero.",
        body: "Ten years of scouting, sponsorships and operations, from a grassroots team to EU Masters qualification.",
        stats: [
            { value: "5", label: "national titles" },
            { value: matchRecord, label: "match record" },
            { value: "$48,904", label: "prize money" },
        ],
        lineup: "Since 2015, I’ve founded or co-founded Riddle Esports, ReddMaten, Orgside and Ditt Eventyr.",
    },
    ai: {
        org: "Ditt Eventyr",
        meta: "Technical co-founder",
        outcome: "One photo becomes a hardcover book.",
        title: "An AI pipeline that makes a child the hero of the book.",
        body: "Upload one photo and the AI illustrations carry the child's face through a hardcover book printed in Norway. Names are encrypted and photos stored privately.",
        lineup: "As Marketing & AI Specialist at ThePitch AS in 2026, I put AI agents to work and built internal tools with Claude Code.",
    },
};

export type ProductArt = "world-cup" | "riddle" | "books" | "dashboard" | "closet" | "body" | "produce" | "broadcast";

export interface Product {
    art: ProductArt;
    featuredFor?: ConfigId;
    name: string;
    role: string;
    period?: string;
    status?: { label: string; live?: boolean };
    description: string;
    /** Leave out for a private build without a public page */
    href?: string;
    detail?: string;
    caseStudy?: string;
}

export const products: Product[] = [
    {
        name: "Ditt Eventyr",
        art: "books",
        featuredFor: "ai",
        role: "Technical co-founder",
        status: { label: "Live", live: true },
        description:
            "One photo becomes a hardcover with the child's name in the story and their face in the AI illustrations. Printed in Norway.",
        href: "https://www.ditteventyr.no",
        detail: "Built and runs the store, the AI pipeline and privacy.",
    },
    {
        name: "Esports World Cup",
        art: "world-cup",
        featuredFor: "pm",
        role: "Senior PM, ESL FACEIT Group",
        period: "2023-24",
        description: "Product requirements, workflows and roadmap for the Gamers8 ecosystem that became the Esports World Cup.",
        href: "https://esportsworldcup.com/en",
    },
    {
        name: "Orgside",
        art: "dashboard",
        role: "Founder & Product Manager",
        period: "2026-now",
        status: { label: "Live", live: true },
        description: "One platform replaces ten tools for esports teams, from rosters and scrims to finances, scouting, contracts and scheduling.",
        href: "https://orgside.com",
        detail: "A Discord bot and AI chat handle the admin. Live since June 2026.",
    },
    {
        name: "Riddle Esports",
        art: "riddle",
        featuredFor: "lead",
        role: "Founder & GM",
        period: "2015-25",
        description: "Five national titles, a 27-1 run and EU Masters qualification in ten years.",
        href: "https://riddle.no",
        caseStudy: "/case-studies/riddle-esports",
    },
    {
        name: "Foldsie",
        art: "closet",
        role: "Designed & built",
        status: { label: "Public beta" },
        description:
            "Photograph your clothes and Foldsie cuts them out on the device, then puts together a fresh look every morning.",
        href: "https://foldsie.com",
        detail: "An iPhone and iPad app with its own backend and website.",
    },
    {
        name: "EzGym",
        art: "body",
        role: "Designed & built",
        status: { label: "TestFlight" },
        description:
            "A workout planner and logger for iPhone. The body heats up where you have trained, and the app suggests your next weight.",
        detail: "Native SwiftUI, with no account and no tracking.",
    },
    {
        name: "ReddMaten",
        art: "produce",
        role: "Founder",
        period: "2025-26",
        status: { label: "Concept" },
        description: "A marketplace concept where farmers sell surplus and imperfect produce straight to consumers.",
        href: "https://reddmaten.no",
        caseStudy: "/case-studies/reddmaten",
    },
    {
        name: "GGWP Studio",
        art: "broadcast",
        role: "Designed & built",
        status: { label: "Early access" },
        description: "Broadcast graphics for esports leagues, run from the browser and played out through OBS.",
        href: "https://ggwp.no",
        detail: "Built with Next.js and Supabase using Claude Code.",
    },
];

// The selected product occupies the feature spread. Its slot in the gallery folds away.
export function featuredProduct(id: ConfigId) {
    return products.find((product): product is Product & { href: string } => product.featuredFor === id && !!product.href)!;
}

export const alsoBuilt = { name: "Samtak", href: "https://samtakhelse.no", note: "client website and IT support" };

export interface Release {
    org: string;
    role: string;
    featuredFor?: ConfigId;
    /** Start year for current roles, full span for past ones */
    period?: string;
    summary: string;
    href?: string;
}

export const currentReleases: Release[] = [
    {
        org: "Orgside",
        role: "Founder & Product Manager",
        period: "Since 2026",
        summary:
            "B2B SaaS that replaces around ten tools for esports teams. Built end to end with Claude Code, live since June 2026.",
        href: "https://orgside.com",
    },
    {
        org: "Ditt Eventyr",
        featuredFor: "ai",
        role: "Technical co-founder",
        summary: "AI-personalized children's books, printed in Norway. Owns the store, the AI pipeline and privacy.",
        href: "https://www.ditteventyr.no",
    },
];

export const pastReleases: Release[] = [
    {
        org: "ThePitch AS",
        role: "Marketing & AI Specialist",
        period: "2026",
        summary:
            "Fixed-term cover. Put AI agents into daily operations, built internal tools with Claude Code (including a contract builder with ready-made clauses and signing) and ran paid search for client accounts.",
        href: "https://thepitch.no",
    },
    {
        org: "ReddMaten",
        role: "Founder",
        period: "2025-26",
        summary:
            "Marketplace concept connecting farmers directly with consumers to sell surplus and imperfect produce. Designed both value propositions and the operating model; the concept earned media coverage.",
        href: "/case-studies/reddmaten",
    },
    {
        org: "ESL FACEIT Group",
        featuredFor: "pm",
        role: "Senior Product Manager",
        period: "2023-24",
        summary:
            "Product requirements, workflows and roadmap for the Gamers8 ecosystem that became the Esports World Cup. Managing events on site in Riyadh within four weeks of joining.",
    },
    {
        org: "s360",
        role: "Paid Search Coordinator",
        period: "2021-23",
        summary:
            "Paid search for a client portfolio including Toyota Norway at an award-winning Nordic agency: bidding, budgets, testing and ROAS reporting.",
    },
    {
        org: "Microsoft",
        role: "Market Manager",
        period: "2020-21",
        summary:
            "Commercial execution across 30+ retail stores with retail partners and store teams, consistently exceeding sales targets.",
    },
    {
        org: "Riddle Esports",
        featuredFor: "lead",
        role: "Founder & General Manager",
        period: "2015-25",
        summary: "Five national titles, a 27-1 run and EU Masters qualification.",
        href: "/case-studies/riddle-esports",
    },
];

// Share the existing deep links between the lineup and the reading dial.
// The employer's name can differ from the event it produced.
export const releases = [...currentReleases, ...pastReleases].map((entry, index) => ({
    ...entry,
    id: `release-${entry.featuredFor ?? index + 1}`,
    project: entry.featuredFor
        ? featuredProduct(entry.featuredFor).art
        : products.find(({ name }) => name === entry.org)?.art,
}));

// Each illustration counts one unit per week, store or year. Keep the
// qualifiers with the figures. The linked caption explains what happened.
const riyadhWeeks = 4;
const microsoftStores = 30;
const riddleYears = 10;

export const capabilities = [
    {
        key: "product",
        label: "Product",
        org: "ESL FACEIT Group",
        count: riyadhWeeks,
        evidence: `On site in Riyadh within ${riyadhWeeks} weeks`,
        outcome: "Managed events on site in Riyadh",
        items: [
            "Product strategy",
            "Roadmapping",
            "User discovery",
            "Pricing & go-to-market",
            "Stakeholder management",
            "Data & analytics",
        ],
    },
    {
        key: "growth",
        label: "Growth",
        org: "Microsoft",
        count: microsoftStores,
        evidence: `${microsoftStores}+ retail stores at Microsoft`,
        outcome: "Exceeded sales targets at Microsoft",
        items: ["SEM & paid search", "Analytics", "AI automation & agents"],
    },
    {
        key: "leadership",
        label: "Leadership",
        org: "Riddle Esports",
        count: riddleYears,
        evidence: `${riddleYears} years as founder & GM at Riddle`,
        outcome: "Riddle won five national titles",
        items: ["Led up to 30 players and staff", "Cross-functional delivery", "Esports operations"],
    },
] as const;

export const specGroups = [
    { label: "Open to", items: ["Senior Product Manager", "Product Lead / Head of Product", "AI product & automation"] },
    { label: "Based in", items: ["Sarpsborg, Norway", "CET (UTC+1)"] },
    {
        label: "Build stack",
        items: [
            "Next.js",
            "React",
            "Swift",
            "SwiftUI",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Node.js",
            "PostgreSQL",
            "Supabase",
            "REST APIs",
            "Git",
            "Vercel",
            "Claude Code",
            "Codex",
        ],
    },
    {
        label: "Languages",
        items: [
            "Norwegian (native)",
            "Kurdish (native)",
            "English (native)",
            "German (limited working)",
            "Arabic (limited working)",
        ],
    },
    { label: "Education", items: ["Information Systems studies, Østfold University College, 2014-16"] },
    {
        label: "Riddle Esports",
        items: [
            "5 national titles, including Telenorligaen, Telialigaen, GGLigaen and NLC Spring 2023",
            "27-1 match record across three seasons",
            "EU Masters qualification",
            "Top 4 in NLC, 17th in Europe (May 2023)",
            "$48,904 prize money",
            "6+ game titles",
        ],
    },
];

export const clients: (Logo & { displayHeight: number })[] = [
    { src: "/logos/esl-mono.png", alt: "ESL FACEIT Group", width: 1000, height: 746, displayHeight: 40 },
    { ...ewcLogo, displayHeight: 28 },
    { src: "/logos/toyota.svg", alt: "Toyota", width: 950, height: 157, displayHeight: 20 },
    { src: "/logos/microsoft.png", alt: "Microsoft", width: 2560, height: 546, displayHeight: 26 },
    { src: "/logos/heroic.png", alt: "Heroic", width: 682, height: 602, displayHeight: 40 },
];

// Visible on the page and mirrored 1:1 in the FAQPage JSON-LD. Recruiter questions first.
export const faqs: { topic: string; question: string; answer: string }[] = [
    {
        topic: "Availability",
        question: "Is Mohammed Barzinje open to new roles?",
        answer: "Yes, and available at short notice. Mohammed is open to Senior Product Manager, Product Lead or Head of Product, and AI product roles. The fastest route is email at mohammedbarzinje@gmail.com or a message on LinkedIn.",
    },
    {
        topic: "Location",
        question: "Where is Mohammed Barzinje based?",
        answer: "Sarpsborg, Norway, in the CET time zone (UTC+1). Mohammed works with teams across Europe and has worked on site in Riyadh for ESL FACEIT Group.",
    },
    {
        topic: "Background",
        question: "Who is Mohammed Barzinje?",
        answer: "Mohammed Barzinje is a Senior Product Manager based in Sarpsborg, Norway, with more than ten years of building products, teams and brands across esports, marketplaces and AI. Previously Senior Product Manager at ESL FACEIT Group; founder of Riddle Esports, ReddMaten and Orgside; technical co-founder of Ditt Eventyr.",
    },
    {
        topic: "ESL FACEIT Group",
        question: "What did Mohammed do at ESL FACEIT Group?",
        answer: "From May 2023 to March 2024, Mohammed was a Senior Product Manager at ESL FACEIT Group, working cross-functionally on product requirements, workflows and roadmap for the Gamers8 ecosystem, which became the Esports World Cup. Within four weeks of joining, Mohammed was managing events on site in Riyadh and stayed for the full duration of Gamers8.",
    },
    {
        topic: "Companies founded",
        question: "What companies has Mohammed Barzinje founded?",
        answer: "Riddle Esports in 2015, run for ten years: five national titles, EU Masters qualification and a 27-1 record across three seasons. Mohammed also founded Orgside, a live B2B SaaS for esports teams, and ReddMaten, a marketplace concept for surplus produce, and is technical co-founder of Ditt Eventyr, a service for AI-personalized children's books.",
    },
    {
        topic: "AI products",
        question: "What AI products has Mohammed built?",
        answer: "As technical co-founder of Ditt Eventyr, Mohammed built and runs the AI illustration pipeline that puts a child's face into a personalized book. Mohammed also built Orgside and GGWP Studio with Claude Code, and Foldsie, a closet app in public beta with AI outfit ideas and virtual try-on. At ThePitch AS, Mohammed put AI agents into daily operations and built internal tools, including a contract builder.",
    },
    {
        topic: "Languages",
        question: "Which languages does Mohammed speak?",
        answer: "Five: Norwegian, Kurdish and English at native level, plus German and Arabic at a limited working level.",
    },
    {
        topic: "Industries",
        question: "Which industries does Mohammed know best?",
        answer: "Esports (tournament platforms, team operations, fan products), marketplaces (direct-to-consumer commerce, two-sided platforms) and AI-driven consumer and B2B software.",
    },
];
