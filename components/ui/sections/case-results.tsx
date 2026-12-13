import type { CaseStudy } from "@/lib/case-studies";

export function CaseResults({ results }: Pick<CaseStudy, "results">) {
    return (
        <dl className="case-stats" aria-label="Results">
            {results.map(({ metric, value }) => (
                <div key={metric}>
                    <dt>{metric}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
