import { Button } from "@packages/ui/components/button";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { CartLink } from "@/components/cart-link";
import { HeaderUserMenu } from "@/components/site-header-menu";
import { WishlistLink } from "@/components/wishlist-link";
import { getMenu, getSiteChrome } from "@/lib/site/public-api";
import type { MenuItem } from "@/lib/types";
import { withBase } from "@/lib/url";
import { AnnouncementBar, SiteFooter } from "./_site/-lib/site-chrome";

// The public site's chrome: header with the pages menu, footer. A page's
// layout hides or restyles them through the data-site-* attributes
// (_site/-lib/page-frame.tsx).
export const Route = createFileRoute("/_site")({
  loader: async () => {
    const [menu, chrome] = await Promise.all([
      getMenu(),
      getSiteChrome(),
    ]);
    return {
      menu,
      chrome,
    };
  },
  head: () => ({
    links: [
      {
        rel: "stylesheet",
        href: withBase("/styles/content.css"),
      },
    ],
  }),
  component: SiteLayout,
});

function SiteLayout() {
  const { menu, chrome } = Route.useLoaderData();
  return (
    <div
      data-site-theme
      className="flex min-h-screen flex-col bg-canvas text-foreground"
    >
      <AnnouncementBar blocks={chrome.headerBlocks} />
      <header
        data-site-header
        className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      >
        <nav className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
          <Link to="/" className="mr-2 shrink-0 font-semibold tracking-tight">
            Monokit
          </Link>
          <div
            data-site-nav
            className="flex min-w-0 flex-wrap items-center gap-1"
          >
            <Button variant="ghost" size="sm" asChild>
              <Link to="/shop/products">Products</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link
                to="/posts"
                search={{
                  q: undefined,
                  tag: undefined,
                  page: undefined,
                }}
              >
                Posts
              </Link>
            </Button>
            {menu.map((item) => (
              <MenuLink key={item.path} item={item} />
            ))}
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <WishlistLink />
            <CartLink />
            <HeaderUserMenu />
          </div>
        </nav>
      </header>
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <SiteFooter blocks={chrome.footerBlocks} menu={menu} />
    </div>
  );
}

// A top-level page; its menu children show on hover/focus
function MenuLink({ item }: { item: MenuItem }) {
  const link = (
    <Button variant="ghost" size="sm" asChild>
      <Link
        to="/$"
        params={{
          _splat: item.path,
        }}
      >
        {item.title}
      </Link>
    </Button>
  );
  if (!item.children.length) {
    return link;
  }
  return (
    <div className="group relative">
      {link}
      <ul className="invisible absolute top-full left-0 z-30 min-w-44 rounded-md border bg-popover p-1 opacity-0 shadow-md transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {item.children.map((c) => (
          <li key={c.path}>
            <Link
              to="/$"
              params={{
                _splat: c.path,
              }}
              className="block rounded-sm px-3 py-1.5 text-sm hover:bg-muted"
            >
              {c.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
