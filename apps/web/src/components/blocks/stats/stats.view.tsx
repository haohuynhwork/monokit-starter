import { useContext } from "react";
import {
  BleedContext,
  Glow,
  INNER,
  items,
  type Props,
  SectionHeading,
  str,
} from "../view-kit";

export function Stats({ props: p }: { props: Props }) {
  const list = items<{
    value: string;
    label: string;
  }>(p.items);
  const bleed = useContext(BleedContext);
  const grid = (
    <dl
      className={`relative isolate grid grid-cols-2 gap-y-8 text-background md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:divide-x md:divide-background/10 ${bleed ? `${INNER} py-12 md:py-16` : "overflow-hidden rounded-3xl bg-foreground px-4 py-10 md:py-12"}`}
      style={
        {
          "--cols": Math.min(list.length, 4),
        } as React.CSSProperties
      }
    >
      {list.map((item, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: items have no ids
        <div key={i} className="flex flex-col gap-2 px-4 text-center">
          <dt className="order-2 text-xs font-medium uppercase tracking-widest opacity-60">
            {item.label}
          </dt>
          <dd className="order-1 text-4xl font-bold tracking-tight text-primary sm:text-5xl">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
  if (bleed) {
    return (
      <div>
        <div className={INNER}>
          <SectionHeading title={str(p.title)} />
        </div>
        <div className="relative isolate overflow-hidden bg-foreground">
          <Glow className="-top-32 left-1/4 size-96 bg-primary/25" />
          <Glow className="-right-24 -bottom-40 size-[28rem] bg-secondary/20" />
          {grid}
        </div>
      </div>
    );
  }
  return (
    <div>
      <SectionHeading title={str(p.title)} />
      {grid}
    </div>
  );
}
