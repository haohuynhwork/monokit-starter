import {
  BarChart3,
  Columns3,
  Contact,
  GalleryHorizontal,
  HelpCircle,
  ImageIcon,
  Images,
  LayoutGrid,
  ListOrdered,
  type LucideIcon,
  Megaphone,
  Newspaper,
  PanelLeft,
  PanelTop,
  Quote,
  ShoppingBag,
  Sparkles,
  Tags,
  Type,
} from "lucide-react";
import type { BlockType } from "@/lib/types";

// Every block type for the panel: name, picker entry, where it may go and
// the props a new one starts with. Adding a type: an entry here, a folder
// <type>/ with its view and form, a case in block-list.tsx, an entry in
// FORMS in block-editor.tsx, and the api's pages/domain/block-types.ts.
// Admin only.

// Where a list sits; mirrors the api's place rules
export type BlockPlace = "main" | "column" | "sidebar" | "header" | "footer";

export const BLOCK_GROUPS = [
  "Marketing",
  "Content",
  "Media",
  "Data",
  "Layout",
  "Site",
] as const;

type Info = {
  label: string;
  description: string;
  icon: LucideIcon;
  group: (typeof BLOCK_GROUPS)[number];
  // A new block's props
  defaults: Record<string, unknown>;
  // Only allowed in these places
  onlyIn?: BlockPlace[];
  // Never allowed in these places
  notIn?: BlockPlace[];
};

// The order is the picker's order within a group
export const BLOCKS: Record<BlockType, Info> = {
  richText: {
    label: "Rich text",
    description: "Formatted text, links and inline images",
    icon: Type,
    group: "Content",
    defaults: {
      html: "",
    },
  },
  hero: {
    label: "Hero",
    description: "Big headline with buttons, on or beside an image",
    icon: PanelTop,
    group: "Marketing",
    defaults: {
      title: "Headline",
    },
    notIn: [
      "sidebar",
      "column",
    ],
  },
  image: {
    label: "Image",
    description: "One image with a caption",
    icon: ImageIcon,
    group: "Media",
    defaults: {
      assetKey: "",
      alt: "",
    },
  },
  gallery: {
    label: "Gallery",
    description: "A grid of images",
    icon: Images,
    group: "Media",
    defaults: {
      assetKeys: [],
    },
  },
  productGrid: {
    label: "Product grid",
    description: "Products from the shop, always up to date",
    icon: ShoppingBag,
    group: "Data",
    defaults: {
      limit: 8,
      sort: "newest",
    },
  },
  postList: {
    label: "Latest posts",
    description: "Recent posts, optionally by tag",
    icon: Newspaper,
    group: "Data",
    defaults: {
      limit: 5,
    },
  },
  contactForm: {
    label: "Contact form",
    description: "A form that sends you a message",
    icon: Contact,
    group: "Content",
    defaults: {
      fields: [
        "name",
        "email",
        "subject",
        "message",
      ],
    },
    notIn: [
      "sidebar",
    ],
  },
  faq: {
    label: "FAQ",
    description: "Questions with expandable answers",
    icon: HelpCircle,
    group: "Content",
    defaults: {
      items: [
        {
          question: "",
          answer: "",
        },
      ],
    },
  },
  features: {
    label: "Features",
    description: "Icon cards listing what makes you different",
    icon: Sparkles,
    group: "Marketing",
    defaults: {
      title: "Why choose us",
      columns: 3,
      items: [
        {
          icon: "zap",
          title: "Fast",
          text: "",
        },
        {
          icon: "shield",
          title: "Safe",
          text: "",
        },
        {
          icon: "heart",
          title: "Loved",
          text: "",
        },
      ],
    },
    notIn: [
      "sidebar",
    ],
  },
  stats: {
    label: "Stats",
    description: "A strip of big numbers",
    icon: BarChart3,
    group: "Marketing",
    defaults: {
      items: [
        {
          value: "10k+",
          label: "Happy customers",
        },
        {
          value: "4.9/5",
          label: "Average rating",
        },
      ],
    },
    notIn: [
      "sidebar",
    ],
  },
  steps: {
    label: "Steps",
    description: "Numbered “how it works” steps",
    icon: ListOrdered,
    group: "Marketing",
    defaults: {
      title: "How it works",
      items: [
        {
          title: "Choose",
          text: "",
        },
        {
          title: "Order",
          text: "",
        },
        {
          title: "Enjoy",
          text: "",
        },
      ],
    },
    notIn: [
      "sidebar",
    ],
  },
  testimonials: {
    label: "Testimonials",
    description: "Quotes from happy customers",
    icon: Quote,
    group: "Marketing",
    defaults: {
      title: "What customers say",
      items: [
        {
          quote: "",
          name: "",
        },
      ],
    },
    notIn: [
      "sidebar",
    ],
  },
  logos: {
    label: "Logos",
    description: "Partner or press logos",
    icon: LayoutGrid,
    group: "Marketing",
    defaults: {
      title: "Trusted by",
      assetKeys: [],
    },
    notIn: [
      "sidebar",
    ],
  },
  imageTiles: {
    label: "Image tiles",
    description: "Photo tiles with a label on the image: categories, stories",
    icon: GalleryHorizontal,
    group: "Marketing",
    defaults: {
      tiles: [
        {
          imageKey: "",
          title: "Shop",
          link: {
            label: "Shop now",
            href: "/shop/products",
          },
        },
      ],
    },
    notIn: [
      "sidebar",
      "column",
    ],
  },
  mediaText: {
    label: "Image + text",
    description: "A photo on one half, your story on the other",
    icon: PanelLeft,
    group: "Marketing",
    defaults: {
      imageKey: "",
      side: "left",
      title: "Our story",
    },
    notIn: [
      "sidebar",
      "column",
    ],
  },
  pricing: {
    label: "Pricing",
    description: "Up to four plan cards",
    icon: Tags,
    group: "Marketing",
    defaults: {
      title: "Pricing",
      plans: [
        {
          name: "Basic",
          price: "$0",
          features: [],
        },
        {
          name: "Pro",
          price: "$19",
          period: "/ month",
          features: [],
          highlighted: true,
        },
      ],
    },
    notIn: [
      "sidebar",
      "column",
    ],
  },
  callToAction: {
    label: "Call to action",
    description: "Coloured banner with buttons",
    icon: Megaphone,
    group: "Marketing",
    defaults: {
      title: "Ready to start?",
      cta: {
        label: "Shop now",
        href: "/shop/products",
      },
    },
  },
  announcement: {
    label: "Announcement",
    description: "A short line above the menu: an offer or news",
    icon: Megaphone,
    group: "Site",
    defaults: {
      text: "Free delivery on orders over $50",
    },
    onlyIn: [
      "header",
    ],
  },
  brand: {
    label: "Brand",
    description: "Your shop's name and a short line",
    icon: Type,
    group: "Site",
    defaults: {
      text: "",
    },
    onlyIn: [
      "footer",
    ],
  },
  linkColumns: {
    label: "Link columns",
    description: "Titled columns of links: Shop, Help, About",
    icon: Columns3,
    group: "Site",
    defaults: {
      columns: [
        {
          title: "Shop",
          links: [
            {
              label: "All products",
              href: "/shop/products",
            },
          ],
        },
      ],
    },
    onlyIn: [
      "footer",
    ],
  },
  columns: {
    label: "Columns",
    description: "Two to four columns of blocks side by side",
    icon: Columns3,
    group: "Layout",
    defaults: {
      columns: [
        {
          blocks: [],
        },
        {
          blocks: [],
        },
      ],
    },
    notIn: [
      "sidebar",
      "column",
    ],
  },
};

// The header and footer take only some types
const PLACE_TYPES: Partial<Record<BlockPlace, BlockType[]>> = {
  header: [
    "announcement",
  ],
  footer: [
    "brand",
    "linkColumns",
    "richText",
    "image",
  ],
};

// The types a list in `place` may hold
export function typesFor(place: BlockPlace): BlockType[] {
  return (Object.keys(BLOCKS) as BlockType[]).filter((t) => {
    const info = BLOCKS[t];
    return (
      !info.notIn?.includes(place) &&
      (info.onlyIn?.includes(place) ?? true) &&
      (PLACE_TYPES[place]?.includes(t) ?? true)
    );
  });
}
