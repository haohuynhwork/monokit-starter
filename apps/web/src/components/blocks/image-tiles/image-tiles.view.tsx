import { Link } from "@tanstack/react-router";
import { useContext } from "react";
import {
  BleedContext,
  type CtaLink,
  fileUrl,
  INNER,
  items,
  type Props,
  str,
} from "../view-kit";

type Tile = {
  imageKey: string;
  eyebrow?: string;
  title: string;
  link?: CtaLink;
};

// Edge-to-edge photo tiles, label on the image (categories, stories). One
// tile fills the row; 2 sit side by side; 3+ make a row of tall tiles.
export function ImageTiles({ props: p }: { props: Props }) {
  const tiles = items<Tile>(p.tiles);
  const bleed = useContext(BleedContext);
  const title = str(p.title) && (
    <h2
      className={`text-2xl font-semibold tracking-tight sm:text-3xl ${bleed ? `${INNER} pt-12 sm:pt-16` : ""}`}
    >
      {str(p.title)}
    </h2>
  );
  if (tiles.length >= 3) {
    // Tall tiles side by side, edge to edge, title and link on the photo
    return (
      <div className="flex flex-col gap-6">
        {title}
        <div
          className={`grid gap-1 ${tiles.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"} ${bleed ? "" : "overflow-hidden rounded-2xl"}`}
        >
          {tiles.map((t, i) => (
            <TileLink
              // biome-ignore lint/suspicious/noArrayIndexKey: tiles have no ids
              key={i}
              link={t.link}
              className="group/tile relative block aspect-[3/4] overflow-hidden bg-muted"
            >
              <img
                src={fileUrl(t.imageKey)}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover/tile:scale-105 motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="relative flex h-full flex-col items-start justify-end gap-2 p-6 text-white sm:p-8">
                {t.eyebrow && (
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase">
                    {t.eyebrow}
                  </span>
                )}
                <h3 className="text-2xl leading-none font-black tracking-tight uppercase drop-shadow sm:text-3xl">
                  {t.title}
                </h3>
                {t.link && (
                  <span className="mt-1 border-b-2 border-white pb-0.5 text-sm font-semibold">
                    {t.link.label}
                  </span>
                )}
              </div>
            </TileLink>
          ))}
        </div>
      </div>
    );
  }
  // 1 or 2: large editorial photos, text on the image
  return (
    <div className="flex flex-col gap-6">
      {title}
      <div
        className={`grid gap-1 ${tiles.length === 2 ? "sm:grid-cols-2" : ""} ${bleed ? "" : "overflow-hidden rounded-2xl"}`}
      >
        {tiles.map((t, i) => (
          <TileLink
            // biome-ignore lint/suspicious/noArrayIndexKey: tiles have no ids
            key={i}
            link={t.link}
            className={`group/tile relative block aspect-[4/3] overflow-hidden bg-muted sm:aspect-[5/4] ${tiles.length === 1 ? "sm:aspect-[21/9]" : ""}`}
          >
            <img
              src={fileUrl(t.imageKey)}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover/tile:scale-105 motion-reduce:transition-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
            <div className="relative flex h-full flex-col items-start justify-end gap-3 p-6 text-white sm:p-10">
              {t.eyebrow && (
                <span className="text-xs font-semibold tracking-[0.2em] uppercase">
                  {t.eyebrow}
                </span>
              )}
              <h3 className="max-w-md text-3xl leading-tight font-semibold tracking-tight drop-shadow sm:text-4xl">
                {t.title}
              </h3>
              {t.link && (
                <span className="mt-1 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-foreground">
                  {t.link.label}
                </span>
              )}
            </div>
          </TileLink>
        ))}
      </div>
    </div>
  );
}

// A tile's link (site path or external), or a plain box without one
function TileLink({
  link,
  className,
  children,
}: {
  link?: CtaLink;
  className: string;
  children: React.ReactNode;
}) {
  if (!link) {
    return <div className={className}>{children}</div>;
  }
  return link.href.startsWith("/") ? (
    <Link to={link.href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={link.href} className={className}>
      {children}
    </a>
  );
}
