import { Sparkles } from "lucide-react";
import { ICONS, items, type Props, str } from "../view-kit";

const GRID_COLS: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

// A strip of promises (guarantee, shipping, ...): centered items split by
// thin dividers
export function Features({ props: p }: { props: Props }) {
  const list = items<{
    icon: string;
    title: string;
    text?: string;
  }>(p.items);
  return (
    <div className="flex flex-col gap-8">
      {(str(p.title) || str(p.subtitle)) && (
        <div className="mx-auto max-w-2xl text-center">
          {str(p.title) && (
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              {str(p.title)}
            </h2>
          )}
          {str(p.subtitle) && (
            <p className="mt-2 text-pretty text-muted-foreground">
              {str(p.subtitle)}
            </p>
          )}
        </div>
      )}
      <div
        className={`grid divide-y border-y sm:divide-y-0 ${GRID_COLS[Number(p.columns)] ?? GRID_COLS[3]} sm:[&>*:not(:first-child)]:border-l`}
      >
        {list.map((item, i) => {
          const Icon = ICONS[item.icon] ?? Sparkles;
          return (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: items have no ids
              key={i}
              className="flex flex-col items-center gap-3 px-6 py-8 text-center"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-foreground/15 text-secondary">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="font-semibold tracking-tight">{item.title}</h3>
              {item.text && (
                <p className="max-w-xs text-pretty text-sm text-muted-foreground">
                  {item.text}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
