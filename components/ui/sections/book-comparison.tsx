import { Plus } from "lucide-react";
import Image from "next/image";

// Inspect the original sample and the flat cover at matching eye height.
// Keep the two crops out of the page flow and leave the full book in place.
export function BookComparison() {
    return (
        <details className="book-comparison">
            <summary>
                <Plus aria-hidden="true" />
                Compare<span className="sr-only"> the sample photo and the illustration</span>
            </summary>
            <div className="book-pair">
                <figure>
                    <div className="book-lens">
                        <Image src="/art/portrait-sample.webp" alt="Detail of the child's face in the sample photo" width={360} height={450} unoptimized />
                    </div>
                    <figcaption className="label"><span>Source </span>photo</figcaption>
                </figure>
                <figure>
                    <div className="book-lens">
                        <Image src="/art/papriko.webp" alt="Detail of the same child illustrated on the book cover" width={940} height={940} unoptimized />
                    </div>
                    <figcaption className="label">AI cover</figcaption>
                </figure>
            </div>
        </details>
    );
}
