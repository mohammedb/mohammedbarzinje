export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  art: "produce" | "riddle";
  logo?: string;

  // Search and share copy. The title template adds " | Mohammed Barzinje" (20 characters),
  // so metaTitle stays at 40 or fewer to keep the full title within 60.
  metaTitle: string;
  metaDescription: string;

  // ISO dates for the sitemap and the Article JSON-LD. Bump `updated` when the content changes.
  published: string;
  updated: string;

  // Core content
  challenge: string;
  solution: string;
  outcome?: string;
  results: {
    metric: string;
    value: string;
  }[];

  // Meta
  timeline: string;
  role: string;
  technologies: string[];
  externalLink?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "reddmaten",
    title: "ReddMaten",
    category: "Sustainability",
    tagline: "Saving 'ugly' produce from going to waste",
    art: "produce",
    logo: "/projects/reddmaten.jpg",

    metaTitle: "ReddMaten: Food Waste Marketplace",
    metaDescription:
      "Case study: how Mohammed Barzinje designed ReddMaten, a two-sided marketplace concept where Norwegian farms sell surplus and imperfect produce to consumers.",
    published: "2025-12-10",
    updated: "2026-10-30",

    challenge:
      "Every year, millions of tons of perfectly edible produce are discarded simply because they don't meet cosmetic standards. Farmers lose revenue, consumers miss out on affordable options, and the environmental impact is massive. Traditional supply chains have no room for 'imperfect' fruits and vegetables.",

    solution:
      "Founded ReddMaten and built the platform for a direct-to-consumer marketplace where Norwegian farms sell surplus and 'imperfect' produce straight to consumers. Designed both sides of the marketplace, from farmer onboarding and inventory to logistics and subscription boxes, and an operating model built around food-waste reduction, local agriculture and affordable fresh food.",
    outcome: "The concept earned media coverage.",

    results: [
      { metric: "Stage", value: "Concept" },
      { metric: "Press", value: "Featured" },
      { metric: "Model", value: "Two-sided" },
      { metric: "Focus", value: "Norway" },
    ],

    timeline: "2025 - 2026",
    role: "Founder & Full-Stack Developer",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vipps", "Vercel"],
    externalLink: "https://reddmaten.no",
  },
  {
    slug: "riddle-esports",
    title: "Riddle Esports",
    category: "Esports",
    tagline: "Building Northern Europe's premier esports organization",
    art: "riddle",
    logo: "/projects/riddle.jpg",

    metaTitle: "Riddle Esports: Grassroots to EU Masters",
    metaDescription:
      "Case study: how Mohammed Barzinje grew Riddle Esports from a grassroots team to five national titles, a 27-1 record and EU Masters qualification.",
    published: "2025-12-10",
    updated: "2026-10-30",

    challenge:
      "The Norwegian esports scene lacked a professional, sustainable organization that could compete at the highest European level. Most teams were short-lived, poorly managed, and couldn't provide the infrastructure players needed to develop into world-class competitors.",

    solution:
      "Founded and grew Riddle from a grassroots team into a multi-title esports organization. Built comprehensive player development programs, secured major sponsorships, and created operational systems for scouting, coaching, and competition. Dominated Norwegian League of Legends for 6+ years with an unprecedented 27-1 record across 3 consecutive seasons.",
    outcome: "Qualified for EU Masters and reached 17th in European rankings.",

    results: [
      { metric: "National Titles", value: "5+" },
      { metric: "Historic Record", value: "27-1" },
      { metric: "Prize Money", value: "$48,904" },
      { metric: "Years Active", value: "10" },
    ],

    timeline: "2015 - 2025",
    role: "Founder & General Manager",
    technologies: ["Discord", "Notion", "Analytics", "Streaming", "Event Production"],
    externalLink: "https://riddle.no",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
