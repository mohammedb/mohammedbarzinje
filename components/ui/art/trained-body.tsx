import Image from "next/image";
import body from "@/public/art/ezgym-body.png";

// The front and back views from EzGym with its sample training week.
export function TrainedBody() {
    return (
        <div className="body-scene">
            <Image
                src={body}
                alt="EzGym’s pixel body from the front and back. Trained muscles glow from red to cream on a cold blue figure."
                unoptimized
            />
            <span className="body-warmup" aria-hidden="true" />
        </div>
    );
}
