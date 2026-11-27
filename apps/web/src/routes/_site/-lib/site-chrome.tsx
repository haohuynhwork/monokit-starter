import { Link } from "@tanstack/react-router";
import type { Block, MenuItem } from "@/lib/types";
import { withBase } from "@/lib/url";

// The site header's announcement bar and the footer, from the default
// layout's headerBlocks / footerBlocks (ideas/pages "Layout"). Without footer
// blocks the built-in footer shows.

type CtaLink = {
  label: string;
  href: string;
};
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

const FOOTER_LINK = "text-sm text-white/70 transition-colors hover:text-white";

const SITE_NAME = "Monokit";

function SiteLink({ link, className }: { link: CtaLink; className?: string }) {
  return link.href.startsWith("/") ? (
    <Link to={link.href} className={className}>
      {link.label}
    </Link>
  ) : (
    <a href={link.href} className={className}>
      {link.label}
    </a>
  );
}

// Announcement blocks as one black bar, side by side
export function AnnouncementBar({ blocks }: { blocks: Block[] }) {
  const items = blocks.filter((b) => b.type === "announcement");
  if (!items.length) {
    return null;
  }
  return (
    <div
      data-site-announcement
      className="bg-neutral-950 px-4 py-2 text-center text-xs text-white sm:text-sm"
    >
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-1">
        {items.map((b) => {
          const link = b.props.link as CtaLink | undefined;
          return (
            <li key={b.id} className="flex items-center gap-2">
              <span>{str(b.props.text)}</span>
              {link && (
                <SiteLink
                  link={link}
                  className="font-semibold underline underline-offset-4"
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <nav aria-label={title} className="flex flex-col gap-2.5">
      <h2 className="mb-1 text-xs font-semibold tracking-[0.15em] text-white/45 uppercase">
        {title}
      </h2>
      {children}
    </nav>
  );
}

function Brand({ name, text }: { name?: string; text?: string }) {
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <Link to="/" className="text-xl font-semibold tracking-tight">
        {name ?? SITE_NAME}
      </Link>
      {text && (
        <p className="whitespace-pre-line text-sm text-white/65">{text}</p>
      )}
    </div>
  );
}

// One grid cell per brand and per link column; rich text and images take
// a full row
function FooterBlocks({ blocks }: { blocks: Block[] }) {
  const cells: React.ReactNode[] = [];
  const rows: React.ReactNode[] = [];
  for (const b of blocks) {
    const p = b.props;
    if (b.type === "brand") {
      cells.push(<Brand key={b.id} name={str(p.name)} text={str(p.text)} />);
    } else if (b.type === "linkColumns") {
      const columns =
        (p.columns as {
          title: string;
          links: CtaLink[];
        }[]) ?? [];
      columns.forEach((c, i) => {
        cells.push(
          // biome-ignore lint/suspicious/noArrayIndexKey: columns have no ids
          <FooterColumn key={`${b.id}-${i}`} title={c.title}>
            {c.links.map((l) => (
              <SiteLink
                key={l.href + l.label}
                link={l}
                className={FOOTER_LINK}
              />
            ))}
          </FooterColumn>,
        );
      });
    } else if (b.type === "richText") {
      rows.push(
        <div
          key={b.id}
          className="app_content text-sm [--tw-prose-body:rgb(255_255_255/0.7)] [--tw-prose-bold:#fff] [--tw-prose-headings:#fff] [--tw-prose-links:#fff]"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: sanitized by the api
          dangerouslySetInnerHTML={{
            __html: str(p.html) ?? "",
          }}
        />,
      );
    } else if (b.type === "image" && str(p.assetKey)) {
      rows.push(
        <img
          key={b.id}
          src={withBase(`/serve/${p.assetKey}`)}
          alt={str(p.alt) ?? ""}
          loading="lazy"
          className="max-h-16 w-auto self-start"
        />,
      );
    }
  }
  return (
    <>
      {cells.length > 0 && (
        <div
          data-site-footer-links
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(var(--n),minmax(0,1fr))]"
          style={
            {
              "--n": Math.max(1, cells.length - 1),
            } as React.CSSProperties
          }
        >
          {cells}
        </div>
      )}
      {rows}
    </>
  );
}

// Built in: brand, Shop / Explore (menu pages) / Help columns
function BuiltInFooter({ menu }: { menu: MenuItem[] }) {
  return (
    <div
      data-site-footer-links
      className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]"
    >
      <Brand text="Gear made to last, shipped to your door. Free delivery on orders over $50." />
      <FooterColumn title="Shop">
        <Link to="/shop/products" search={{}} className={FOOTER_LINK}>
          All products
        </Link>
        <Link to="/shop/wishlist" className={FOOTER_LINK}>
          Wishlist
        </Link>
        <Link to="/shop/cart" className={FOOTER_LINK}>
          Cart
        </Link>
      </FooterColumn>
      <FooterColumn title="Explore">
        {menu.map((item) => (
          <Link
            key={item.path}
            to="/$"
            params={{
              _splat: item.path,
            }}
            className={FOOTER_LINK}
          >
            {item.title}
          </Link>
        ))}
        <Link
          to="/posts"
          search={{
            q: undefined,
            tag: undefined,
            page: undefined,
          }}
          className={FOOTER_LINK}
        >
          Journal
        </Link>
      </FooterColumn>
      <FooterColumn title="Help">
        <Link to="/account" className={FOOTER_LINK}>
          My account
        </Link>
        <Link to="/account/orders" className={FOOTER_LINK}>
          Orders
        </Link>
      </FooterColumn>
    </div>
  );
}

export function SiteFooter({
  blocks,
  menu,
}: {
  blocks: Block[];
  menu: MenuItem[];
}) {
  const brand = blocks.find((b) => b.type === "brand");
  return (
    <footer
      data-site-footer
      className="mt-16 border-t border-white/10 bg-neutral-950 text-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pt-14 pb-8">
        {blocks.length ? (
          <FooterBlocks blocks={blocks} />
        ) : (
          <BuiltInFooter menu={menu} />
        )}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-white/60">
          <span>
            © {new Date().getFullYear()} {str(brand?.props.name) ?? SITE_NAME}
          </span>
          <a href={withBase("/admin")} className="ml-auto hover:text-white">
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
