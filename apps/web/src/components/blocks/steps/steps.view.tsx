import { items, type Props, SectionHeading, str } from "../view-kit";

export function Steps({ props: p }: { props: Props }) {
  const list = items<{
    title: string;
    text?: string;
  }>(p.items);
  return (
    <div>
      <SectionHeading title={str(p.title)} subtitle={str(p.subtitle)} />
      <ol
        className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
        style={
          {
            "--cols": Math.min(list.length, 4),
          } as React.CSSProperties
        }
      >
        {list.map((item, i) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: items have no ids
            key={i}
            className="flex flex-col gap-3 border-t-2 border-foreground pt-6"
          >
            <span className="text-4xl leading-none font-semibold text-secondary tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-lg font-semibold tracking-tight">
              {item.title}
            </h3>
            {item.text && (
              <p className="text-pretty text-muted-foreground">{item.text}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
