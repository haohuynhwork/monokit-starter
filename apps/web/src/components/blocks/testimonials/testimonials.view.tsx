import { Star } from "lucide-react";
import { useContext } from "react";
import { BleedContext, INNER, items, type Props, str } from "../view-kit";

// Customer quotes as white cards; a tinted band on full-width templates
export function Testimonials({ props: p }: { props: Props }) {
  const list = items<{
    quote: string;
    name: string;
    role?: string;
  }>(p.items);
  const bleed = useContext(BleedContext);
  return (
    <div className={bleed ? "bg-muted" : ""}>
      <div
        className={`flex flex-col gap-8 ${bleed ? `${INNER} py-14 sm:py-20` : ""}`}
      >
        {str(p.title) && (
          <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            {str(p.title)}
          </h2>
        )}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((item, i) => (
            <figure
              // biome-ignore lint/suspicious/noArrayIndexKey: items have no ids
              key={i}
              className="flex flex-col gap-4 rounded-xl bg-card p-6 shadow-sm sm:p-7"
            >
              <div className="flex gap-0.5" role="img" aria-label="5 out of 5">
                {[
                  0,
                  1,
                  2,
                  3,
                  4,
                ].map((n) => (
                  <Star
                    key={n}
                    className="size-4 fill-foreground text-foreground"
                  />
                ))}
              </div>
              <blockquote className="flex-1 text-pretty text-lg leading-relaxed">
                {item.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t pt-4 text-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted font-semibold">
                  {item.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">{item.name}</span>
                  {item.role && (
                    <span className="text-muted-foreground">{item.role}</span>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
