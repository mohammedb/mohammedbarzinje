import { RecordFigures } from "@/components/ui/sections/record-figures";
import type { CaseStudy } from "@/lib/case-studies";
import { matchRecord, riddleRecord } from "@/lib/profile";

// Keep a simple pair in the index. In each article give the leading
// result the same space as the title, once, ahead of the other facts.
const findings = { riddle: "Historic Record", produce: "Model" };

export function CaseResults({ results, art }: Pick<CaseStudy, "results"> & { art?: CaseStudy["art"] }) {
    const lead = art && results.find(({ metric }) => metric === findings[art]);
    return (
        <dl className="case-stats" aria-label="Results">
            {lead && (
                <div className="case-finding">
                    <dt>{lead.metric}</dt>
                    <dd>
                        {lead.value === matchRecord ? (
                            <>
                                <RecordFigures />
                                <span className="record-note label">
                                    {riddleRecord.wins + riddleRecord.losses} matches<br />
                                    {riddleRecord.span}
                                </span>
                            </>
                        ) : lead.value}
                        {art === "produce" && (
                            <span className="market-route label" role="img" aria-label="Concept for farmers to sell directly to consumers">
                                Farmers <span /> Consumers
                            </span>
                        )}
                    </dd>
                </div>
            )}
            {results.filter((result) => result !== lead).map(({ metric, value }) => (
                <div key={metric}>
                    <dt>{metric}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
