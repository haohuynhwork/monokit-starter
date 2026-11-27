import { readFile } from "node:fs/promises";
import { Logger } from "@nestjs/common";
import type { CommandBus, QueryBus } from "@nestjs/cqrs";
import { CreatePageCommand } from "../contexts/pages/application/commands/create-page.command.js";
import { CreatePageLayoutCommand } from "../contexts/pages/application/commands/create-page-layout.command.js";
import { PublishPageCommand } from "../contexts/pages/application/commands/publish-page.command.js";
import { UpdatePageCommand } from "../contexts/pages/application/commands/update-page.command.js";
import { UpdatePageLayoutCommand } from "../contexts/pages/application/commands/update-page-layout.command.js";
import { ListPageLayoutsQuery } from "../contexts/pages/application/queries/list-page-layouts.query.js";
import { ListPagesQuery } from "../contexts/pages/application/queries/list-pages.query.js";
import { IsPostPathTakenQuery } from "../contexts/posts/application/queries/is-post-path-taken.query.js";
import { EnsureFolderCommand } from "../contexts/storage/application/commands/ensure-folder.command.js";
import { UploadAssetCommand } from "../contexts/storage/application/commands/upload-asset.command.js";
import { GetAssetQuery } from "../contexts/storage/application/queries/get-asset.query.js";
import { ListUsersQuery } from "../contexts/users/application/queries/list-users.query.js";

// The home page (routes/_site/index.tsx shows the page with path 'home'):
// a product introduction on the Landing layout, in the spirit of outdoor
// brand sites (full-width photos, short uppercase headlines). Every section
// is editable in the panel under Pages. 'seed:<name>' stands for a photo in
// ./images, uploaded to the media library when the page is created.
const HOME = {
  slug: "home",
  title: "Home",
  menuOrder: 0,
  showInMenu: false,
  layout: "Landing",
  settings: {
    showTitle: false,
    blocks: [
      {
        id: "hero",
        type: "hero",
        props: {
          variant: "overlay",
          imageKey: "seed:hero",
          eyebrow: "New season",
          title: "Made for the long way round",
          subtitle:
            "Gear built to last for years outdoors, and repaired when it doesn't. Free delivery on orders over $50.",
          cta: {
            label: "Shop the collection",
            href: "/shop/products",
          },
          secondaryCta: {
            label: "Our story",
            href: "/about",
          },
        },
      },
      {
        id: "categories",
        type: "imageTiles",
        props: {
          title: "Shop by activity",
          tiles: [
            {
              imageKey: "seed:hiker",
              title: "Hiking",
              link: {
                label: "Shop hiking",
                href: "/shop/products",
              },
            },
            {
              imageKey: "seed:camp",
              title: "Camping",
              link: {
                label: "Shop camping",
                href: "/shop/products",
              },
            },
            {
              imageKey: "seed:climb",
              title: "Climbing",
              link: {
                label: "Shop climbing",
                href: "/shop/products",
              },
            },
            {
              imageKey: "seed:ocean",
              title: "Coast",
              link: {
                label: "Shop coast",
                href: "/shop/products",
              },
            },
          ],
        },
      },
      {
        id: "products",
        type: "productGrid",
        props: {
          title: "New arrivals",
          limit: 8,
          sort: "newest",
        },
      },
      {
        id: "mission",
        type: "mediaText",
        props: {
          imageKey: "seed:forest",
          side: "left",
          eyebrow: "Our mission",
          title: "Buy less, buy better",
          text: "We make fewer things, and make them well. Every product is tested in the field, covered for life, and repaired for free when it wears out.\n\nThe best jacket for the planet is the one you already own.",
          cta: {
            label: "Read our story",
            href: "/about",
          },
        },
      },
      {
        id: "stats",
        type: "stats",
        props: {
          items: [
            {
              value: "25k+",
              label: "Customers outdoors",
            },
            {
              value: "4.9/5",
              label: "Average review",
            },
            {
              value: "1,200",
              label: "Items repaired last year",
            },
            {
              value: "30 days",
              label: "Free returns",
            },
          ],
        },
      },
      {
        id: "stories",
        type: "imageTiles",
        props: {
          tiles: [
            {
              imageKey: "seed:group",
              eyebrow: "Stories",
              title: "Three weeks on the trail",
              link: {
                label: "Read the journal",
                href: "/posts",
              },
            },
            {
              imageKey: "seed:landscape",
              eyebrow: "Repair & care",
              title: "Keep your gear going",
              link: {
                label: "Learn how",
                href: "/about",
              },
            },
          ],
        },
      },
      {
        id: "features",
        type: "features",
        props: {
          title: "Why shop with us",
          columns: 3,
          items: [
            {
              icon: "shield",
              title: "Built to last",
              text: "Tough materials, tested in the field, guaranteed for life.",
            },
            {
              icon: "truck",
              title: "Free shipping over $50",
              text: "Tracked delivery, usually in 2 to 4 days.",
            },
            {
              icon: "leaf",
              title: "Responsibly made",
              text: "Recycled fabrics and recyclable packaging.",
            },
          ],
        },
      },
      {
        id: "testimonials",
        type: "testimonials",
        props: {
          title: "From the trail",
          items: [
            {
              quote:
                "My pack has done three seasons and still looks new. When a buckle broke, they fixed it for free.",
              name: "Linh",
              role: "Sapa",
            },
            {
              quote:
                "Ordered on Monday, on the mountain by Friday. Exactly what I needed.",
              name: "Minh",
              role: "Da Lat",
            },
            {
              quote:
                "Fair prices, honest descriptions, and gear that lasts. I don't shop anywhere else.",
              name: "An",
              role: "Da Nang",
            },
          ],
        },
      },
      {
        id: "cta",
        type: "callToAction",
        props: {
          title: "Get out there",
          text: "New gear every season. Free delivery on orders over $50.",
          cta: {
            label: "Start shopping",
            href: "/shop/products",
          },
          secondaryCta: {
            label: "Contact us",
            href: "/contact",
          },
        },
      },
    ],
  },
};

// Uploads each 'seed:<name>' photo once (./images/<name>.jpg, into the
// public 'home' folder) and swaps in its media library key
async function withSeedImages(
  commands: CommandBus,
  queries: QueryBus,
  settings: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const json = JSON.stringify(settings);
  const names = [
    ...new Set(
      [
        ...json.matchAll(/"seed:([a-z-]+)"/g),
      ].map((m) => m[1] as string),
    ),
  ];
  if (!names.length) {
    return settings;
  }
  const folderId = await commands.execute(
    new EnsureFolderCommand("home", "Home page", "public"),
  );
  const keys = new Map<string, string>();
  for (const name of names) {
    const content = await readFile(
      new URL(`./images/${name}.jpg`, import.meta.url),
    );
    const id = await commands.execute(
      new UploadAssetCommand(
        content,
        `${name}.jpg`,
        "library",
        "public",
        null,
        folderId,
      ),
    );
    const asset = await queries.execute(
      new GetAssetQuery(
        {
          id,
        },
        null,
      ),
    );
    if (asset) {
      keys.set(name, asset.key);
    }
  }
  return JSON.parse(
    json.replace(/"seed:([a-z-]+)"/g, (_, name: string) =>
      JSON.stringify(keys.get(name) ?? ""),
    ),
  );
}

// The default layout's site header and footer (editable under Pages >
// Layouts > Default)
const SITE_CHROME = {
  headerBlocks: [
    {
      id: "offer",
      type: "announcement",
      props: {
        text: "Free delivery on orders over $50",
        link: {
          label: "Shop now",
          href: "/shop/products",
        },
      },
    },
  ],
  footerBlocks: [
    {
      id: "brand",
      type: "brand",
      props: {
        text: "Gear made to last, shipped to your door. Free delivery on orders over $50.",
      },
    },
    {
      id: "links",
      type: "linkColumns",
      props: {
        columns: [
          {
            title: "Shop",
            links: [
              {
                label: "All products",
                href: "/shop/products",
              },
              {
                label: "Wishlist",
                href: "/shop/wishlist",
              },
              {
                label: "Cart",
                href: "/shop/cart",
              },
            ],
          },
          {
            title: "Explore",
            links: [
              {
                label: "About",
                href: "/about",
              },
              {
                label: "Contact",
                href: "/contact",
              },
              {
                label: "Journal",
                href: "/posts",
              },
            ],
          },
          {
            title: "Help",
            links: [
              {
                label: "My account",
                href: "/account",
              },
              {
                label: "Orders",
                href: "/account/orders",
              },
            ],
          },
        ],
      },
    },
  ],
};

const PAGES: {
  slug: string;
  title: string;
  menuOrder: number;
  showInMenu?: boolean;
  // Name of the layout to use; none is the default layout
  layout?: string;
  settings: Record<string, unknown>;
}[] = [
  HOME,
  {
    slug: "about",
    title: "About",
    menuOrder: 10,
    settings: {
      blocks: [
        {
          id: "intro",
          type: "richText",
          props: {
            html: "<p>Tell visitors who you are. Edit this page in the panel under Pages.</p>",
          },
        },
      ],
    },
  },
  {
    slug: "contact",
    title: "Contact",
    menuOrder: 20,
    settings: {
      blocks: [
        {
          id: "form",
          type: "contactForm",
          props: {
            fields: [
              "name",
              "email",
              "subject",
              "message",
            ],
          },
        },
      ],
    },
  },
];

// Idempotent: a default layout when there is none, and About / Contact
// pages unless a page or post already has their path
export async function seedPages(
  commands: CommandBus,
  queries: QueryBus,
): Promise<void> {
  const logger = new Logger("SeedPages");
  const layouts = await queries.execute(new ListPageLayoutsQuery());
  if (!layouts.length) {
    await commands.execute(new CreatePageLayoutCommand("Default", {}));
    logger.log("Created the Default layout");
  }
  // The site header and footer on the default layout, unless it has some
  const current = await queries.execute(new ListPageLayoutsQuery());
  const def = current.find((l) => l.isDefault);
  if (def && !def.settings.headerBlocks && !def.settings.footerBlocks) {
    await commands.execute(
      new UpdatePageLayoutCommand(BigInt(def.id), {
        settings: {
          ...def.settings,
          ...SITE_CHROME,
        },
      }),
    );
    logger.log("Added the site header and footer");
  }
  let landingId = layouts.find((l) => l.name === "Landing")?.id;
  if (!landingId) {
    landingId = String(
      await commands.execute(
        new CreatePageLayoutCommand("Landing", {
          template: "landing",
        }),
      ),
    );
    logger.log("Created the Landing layout");
  }

  const { items: admins } = await queries.execute(
    new ListUsersQuery(
      {
        role: "admin",
        status: "active",
      },
      1,
      0,
    ),
  );
  const author = admins[0];
  if (!author) {
    logger.warn("No active admin; skipped pages");
    return;
  }
  const pages = await queries.execute(new ListPagesQuery());
  for (const {
    slug,
    title,
    menuOrder,
    showInMenu,
    layout,
    settings,
  } of PAGES) {
    const existing = pages.find((p) => p.path === slug);
    // SEED_RESET_HOME=1 rewrites an existing home page with the seeded
    // design (its blocks, photos and layout); other edits to it are lost
    if (existing && slug === "home" && process.env.SEED_RESET_HOME === "1") {
      await commands.execute(
        new UpdatePageCommand(BigInt(existing.id), {
          settings: await withSeedImages(commands, queries, settings),
          layoutId: BigInt(landingId),
        }),
      );
      logger.log("Reset page /home");
      continue;
    }
    if (existing || (await queries.execute(new IsPostPathTakenQuery(slug)))) {
      logger.log(`Skipped /${slug} (taken)`);
      continue;
    }
    const id = await commands.execute(
      new CreatePageCommand(
        title,
        null,
        layout === "Landing" ? BigInt(landingId) : null,
        BigInt(author.id),
      ),
    );
    await commands.execute(
      new UpdatePageCommand(id, {
        slug,
        settings: await withSeedImages(commands, queries, settings),
        showInMenu: showInMenu ?? true,
        menuOrder,
      }),
    );
    await commands.execute(new PublishPageCommand(id));
    logger.log(`Created page /${slug}`);
  }
}
