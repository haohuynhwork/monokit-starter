import { useContext } from "react";
import {
  BleedContext,
  CtaButton,
  type CtaLink,
  fileUrl,
  type Props,
  str,
} from "../view-kit";

// A photo on one half and text on the other (mission, story)
export function MediaText({ props: p }: { props: Props }) {
  const bleed = useContext(BleedContext);
  const image = str(p.imageKey);
  const right = p.side === "right";
  return (
    <div
      className={`grid items-stretch bg-card md:grid-cols-2 ${bleed ? "" : "overflow-hidden rounded-2xl border"}`}
    >
      <div
        className={`relative min-h-72 bg-muted md:min-h-[32rem] ${right ? "md:order-2" : ""}`}
      >
        {image && (
          <img
            src={fileUrl(image)}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col items-start justify-center gap-5 px-6 py-12 sm:px-12 lg:px-20">
        {str(p.eyebrow) && (
          <span className="text-xs font-semibold tracking-[0.2em] text-secondary uppercase">
            {str(p.eyebrow)}
          </span>
        )}
        <h2 className="max-w-lg text-balance text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
          {str(p.title)}
        </h2>
        {str(p.text) && (
          <p className="max-w-lg text-pretty whitespace-pre-line text-lg text-muted-foreground">
            {str(p.text)}
          </p>
        )}
        <CtaButton cta={p.cta as CtaLink | undefined} arrow className="mt-2" />
      </div>
    </div>
  );
}
