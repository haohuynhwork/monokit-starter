import { useContext } from "react";
import {
  BleedContext,
  CtaButton,
  type CtaLink,
  fileUrl,
  Glow,
  INNER,
  type Props,
  str,
} from "../view-kit";

export function Hero({ props: p }: { props: Props }) {
  const image = str(p.imageKey);
  const variant = str(p.variant) ?? "overlay";
  const cta = p.cta as CtaLink | undefined;
  const secondary = p.secondaryCta as CtaLink | undefined;
  const eyebrow = str(p.eyebrow);
  const bleed = useContext(BleedContext);

  const text = (onImage: boolean, center: boolean) => (
    <>
      {eyebrow && onImage && (
        <span className="text-sm font-semibold tracking-[0.2em] uppercase drop-shadow">
          {eyebrow}
        </span>
      )}
      {eyebrow && !onImage && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm ${onImage ? "border-white/30 bg-white/10 backdrop-blur" : "border-primary/40 bg-card"}`}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-secondary" />
          </span>
          {eyebrow}
        </span>
      )}
      <h1
        className={`text-balance ${onImage ? "max-w-3xl text-5xl leading-[1.02] font-semibold tracking-tight drop-shadow-md sm:text-7xl" : "text-5xl font-bold tracking-tight sm:text-7xl bg-gradient-to-br from-foreground from-40% to-secondary bg-clip-text pb-1 text-transparent"}`}
      >
        {str(p.title)}
      </h1>
      {str(p.subtitle) && (
        <p
          className={`max-w-2xl text-pretty text-lg sm:text-xl ${onImage ? "opacity-90" : "text-muted-foreground"}`}
        >
          {str(p.subtitle)}
        </p>
      )}
      {(cta || secondary) && (
        <div
          className={`mt-4 flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}
        >
          <CtaButton
            cta={cta}
            arrow={!onImage}
            className={
              onImage
                ? "h-10 bg-white px-5 text-sm text-foreground hover:bg-white/85"
                : "shadow-lg shadow-primary/30"
            }
          />
          <CtaButton
            cta={secondary}
            variant="outline"
            className={
              onImage
                ? "h-10 border-white bg-white px-5 text-sm text-foreground hover:bg-white/85"
                : ""
            }
          />
        </div>
      )}
    </>
  );

  if (variant === "split") {
    return (
      <div className="grid items-center gap-10 py-6 md:grid-cols-2 md:py-12">
        <div className="flex flex-col items-start gap-4">
          {text(false, false)}
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-muted to-primary/5">
          {image && (
            <img
              src={fileUrl(image)}
              alt=""
              className="size-full object-cover"
            />
          )}
        </div>
      </div>
    );
  }

  if (variant === "centered" || !image) {
    return (
      <div
        className={`relative isolate overflow-hidden bg-card px-6 ${bleed ? "py-24 sm:py-32" : "rounded-3xl border py-20 sm:py-32"}`}
      >
        {/* Dot grid fading out from the middle, and two warm glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        <Glow className="-top-32 -left-24 size-96 bg-primary/40" />
        <Glow className="-right-24 -bottom-40 size-[28rem] bg-secondary/25" />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          {text(false, true)}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-muted ${bleed ? "" : "rounded-2xl"}`}
    >
      <img
        src={fileUrl(image)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className={`relative bg-gradient-to-t from-black/70 via-black/30 to-transparent text-white ${bleed ? "" : "p-8 sm:p-12"}`}
      >
        <div
          className={`flex flex-col items-start justify-end gap-4 ${bleed ? `${INNER} min-h-[32rem] py-16 sm:min-h-[40rem]` : "min-h-80 sm:min-h-[28rem]"}`}
        >
          {text(true, false)}
        </div>
      </div>
    </div>
  );
}
