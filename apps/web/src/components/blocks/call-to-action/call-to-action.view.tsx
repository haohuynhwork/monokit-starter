import { useContext } from "react";
import {
  BleedContext,
  CtaButton,
  type CtaLink,
  Glow,
  type Props,
  str,
} from "../view-kit";

export function CallToAction({ props: p }: { props: Props }) {
  const bleed = useContext(BleedContext);
  return (
    <div
      className={`relative isolate flex flex-col items-center gap-5 overflow-hidden bg-foreground px-6 text-center text-background ${bleed ? "py-20 sm:py-32" : "rounded-3xl py-16 sm:py-24"}`}
    >
      <Glow className="-top-40 left-1/2 size-[32rem] -translate-x-1/2 bg-primary/30" />
      <Glow className="-right-20 -bottom-32 size-80 bg-secondary/30" />
      <h2 className="max-w-3xl text-balance text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
        {str(p.title)}
      </h2>
      {str(p.text) && (
        <p className="max-w-xl text-pretty text-lg opacity-80">{str(p.text)}</p>
      )}
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <CtaButton
          cta={p.cta as CtaLink | undefined}
          arrow
          className="shadow-lg shadow-primary/30"
        />
        <CtaButton
          cta={p.secondaryCta as CtaLink | undefined}
          variant="outline"
          className="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background"
        />
      </div>
    </div>
  );
}
