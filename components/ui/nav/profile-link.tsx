"use client";

import Link from "next/link";
import { DEFAULT_CONFIG } from "@/lib/config";
import { useConfig } from "@/lib/hooks/use-config";

// The root layout persists across case-study routes, along with the selected profile.
export function ProfileLink({
    section,
    ...props
}: { section: string } & Omit<React.ComponentProps<"a">, "href">) {
    const active = useConfig();
    const query = active === DEFAULT_CONFIG ? "" : `?for=${active}`;
    return <Link href={`/${query}#${section}`} {...props} />;
}
