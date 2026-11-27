import type { Block } from "@/lib/types";
import { CallToAction } from "./call-to-action/call-to-action.view";
import { Columns } from "./columns/columns.view";
import { ContactFormBlock } from "./contact-form/contact-form.view";
import { Faq } from "./faq/faq.view";
import { Features } from "./features/features.view";
import { Gallery } from "./gallery/gallery.view";
import { Hero } from "./hero/hero.view";
import { Image } from "./image/image.view";
import { ImageTiles } from "./image-tiles/image-tiles.view";
import { Logos } from "./logos/logos.view";
import { MediaText } from "./media-text/media-text.view";
import { PostList } from "./post-list/post-list.view";
import { Pricing } from "./pricing/pricing.view";
import { ProductGrid } from "./product-grid/product-grid.view";
import { RichText } from "./rich-text/rich-text.view";
import { Stats } from "./stats/stats.view";
import { Steps } from "./steps/steps.view";
import { Testimonials } from "./testimonials/testimonials.view";
import { BleedContext, bleeds } from "./view-kit";

// Renders a list of blocks on the site (ideas/pages "Blocks"), one view per
// type. Blocks don't know which layout template they're in; <PageFrame> sets
// widths and gaps. The header and footer blocks (announcement, brand,
// linkColumns) are drawn together by routes/_site/-lib/site-chrome.tsx.

// Cancels the list's gap (PageFrame's spacing classes)
const PULL_UP: Record<string, string> = {
  "gap-6": "-mt-6",
  "gap-10": "-mt-10",
  "gap-16": "-mt-16",
};

export function BlockList({
  blocks,
  gap = "gap-10",
  contained = false,
}: {
  blocks: Block[];
  gap?: string;
  // Each block in the site's width (full-width templates)
  contained?: boolean;
}) {
  return (
    <div className={`flex flex-col ${gap}`}>
      {blocks.map((b, i) => {
        // Bands (hero, stats, call to action) span the screen; the rest keep
        // to the site's width
        const bleed = contained && bleeds(b.type, b.props);
        // Two bands in a row touch, without the page's gap between them
        const prev = blocks[i - 1];
        const joined = bleed && prev && bleeds(prev.type, prev.props);
        return (
          <section
            key={b.id}
            id={b.id}
            className={`min-w-0 ${contained && !bleed ? "mx-auto w-full max-w-6xl px-4" : ""} ${joined ? (PULL_UP[gap] ?? "") : ""}`}
          >
            <BleedContext.Provider value={bleed}>
              <BlockView block={b} />
            </BleedContext.Provider>
          </section>
        );
      })}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  const p = block.props;
  switch (block.type) {
    case "richText":
      return <RichText block={block} />;
    case "hero":
      return <Hero props={p} />;
    case "image":
      return <Image block={block} />;
    case "gallery":
      return <Gallery block={block} />;
    case "postList":
      return <PostList block={block} />;
    case "productGrid":
      return <ProductGrid block={block} />;
    case "contactForm":
      return <ContactFormBlock block={block} />;
    case "faq":
      return <Faq block={block} />;
    case "features":
      return <Features props={p} />;
    case "stats":
      return <Stats props={p} />;
    case "steps":
      return <Steps props={p} />;
    case "testimonials":
      return <Testimonials props={p} />;
    case "imageTiles":
      return <ImageTiles props={p} />;
    case "mediaText":
      return <MediaText props={p} />;
    case "logos":
      return <Logos props={p} />;
    case "pricing":
      return <Pricing props={p} />;
    case "callToAction":
      return <CallToAction props={p} />;
    case "columns":
      return <Columns block={block} />;
    default:
      return null;
  }
}
