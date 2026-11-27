import { Button } from "@packages/ui/components/button";
import { ArrowDown, ArrowUp, Copy, Trash2 } from "lucide-react";
import { useMediaPicker } from "@/components/media-picker";
import type { Block, BlockType } from "@/lib/types";
import { AnnouncementForm } from "./announcement/announcement.form";
import { BlockPicker } from "./block-picker";
import { BrandForm } from "./brand/brand.form";
import { CallToActionForm } from "./call-to-action/call-to-action.form";
import { ColumnsForm } from "./columns/columns.form";
import { ContactFormForm } from "./contact-form/contact-form.form";
import { FaqForm } from "./faq/faq.form";
import { FeaturesForm } from "./features/features.form";
import type { BlockChoices, BlockFormProps } from "./form-kit";
import { GalleryForm } from "./gallery/gallery.form";
import { HeroForm } from "./hero/hero.form";
import { ImageForm } from "./image/image.form";
import { ImageTilesForm } from "./image-tiles/image-tiles.form";
import { LinkColumnsForm } from "./link-columns/link-columns.form";
import { LogosForm } from "./logos/logos.form";
import { MediaTextForm } from "./media-text/media-text.form";
import { PostListForm } from "./post-list/post-list.form";
import { PricingForm } from "./pricing/pricing.form";
import { ProductGridForm } from "./product-grid/product-grid.form";
import { BLOCKS, type BlockPlace, typesFor } from "./registry";
import { RichTextForm } from "./rich-text/rich-text.form";
import { StatsForm } from "./stats/stats.form";
import { StepsForm } from "./steps/steps.form";
import { TestimonialsForm } from "./testimonials/testimonials.form";

export type { BlockChoices } from "./form-kit";
export type { BlockPlace } from "./registry";

// Edits a list of blocks (ideas/pages "Blocks") in memory; the page or
// layout editor saves it. The api checks every prop again. Admin only.

// One form per type
const FORMS: Record<BlockType, (props: BlockFormProps) => React.ReactNode> = {
  richText: RichTextForm,
  hero: HeroForm,
  image: ImageForm,
  gallery: GalleryForm,
  productGrid: ProductGridForm,
  postList: PostListForm,
  contactForm: ContactFormForm,
  faq: FaqForm,
  features: FeaturesForm,
  stats: StatsForm,
  steps: StepsForm,
  testimonials: TestimonialsForm,
  logos: LogosForm,
  imageTiles: ImageTilesForm,
  mediaText: MediaTextForm,
  pricing: PricingForm,
  callToAction: CallToActionForm,
  announcement: AnnouncementForm,
  brand: BrandForm,
  linkColumns: LinkColumnsForm,
  columns: ColumnsForm,
};

const newId = () => Math.random().toString(36).slice(2, 10);

function emptyBlock(type: BlockType): Block {
  return {
    id: newId(),
    type,
    props: structuredClone(BLOCKS[type].defaults),
  };
}

export function BlockEditor({
  blocks,
  onChange,
  place,
  choices,
}: {
  blocks: Block[];
  onChange: (blocks: Block[]) => void;
  place: BlockPlace;
  choices: BlockChoices;
}) {
  const picker = useMediaPicker();
  const types = typesFor(place);

  const update = (i: number, block: Block) =>
    onChange(blocks.map((b, j) => (j === i ? block : b)));
  const move = (i: number, by: number) => {
    const next = [
      ...blocks,
    ];
    const [b] = next.splice(i, 1);
    if (b) {
      next.splice(i + by, 0, b);
    }
    onChange(next);
  };
  const pickImage = async () => {
    const file = await picker.open("image");
    // Blocks store the key
    return file?.key ?? null;
  };

  return (
    <div className="flex flex-col gap-3">
      {blocks.length === 0 && (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          No blocks yet.
        </p>
      )}
      {blocks.map((block, i) => {
        const { label, icon: Icon } = BLOCKS[block.type];
        const Form = FORMS[block.type];
        return (
          <div key={block.id} className="rounded-lg border bg-card">
            <div className="flex items-center gap-1 border-b bg-muted/40 px-3 py-1.5">
              <Icon className="mr-1 size-4 text-muted-foreground" />
              <span className="text-sm font-medium">{label}</span>
              <span className="ml-1 font-mono text-xs text-muted-foreground">
                #{block.id}
              </span>
              <div className="ml-auto flex">
                <IconButton
                  label="Move up"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                >
                  <ArrowUp />
                </IconButton>
                <IconButton
                  label="Move down"
                  disabled={i === blocks.length - 1}
                  onClick={() => move(i, 1)}
                >
                  <ArrowDown />
                </IconButton>
                <IconButton
                  label="Duplicate"
                  onClick={() => {
                    const next = [
                      ...blocks,
                    ];
                    next.splice(i + 1, 0, {
                      ...structuredClone(block),
                      id: newId(),
                    });
                    onChange(next);
                  }}
                >
                  <Copy />
                </IconButton>
                <IconButton
                  label="Delete"
                  onClick={() => onChange(blocks.filter((_, j) => j !== i))}
                >
                  <Trash2 />
                </IconButton>
              </div>
            </div>
            <div className="p-3">
              <Form
                block={block}
                onChange={(b) => update(i, b)}
                pickImage={pickImage}
                choices={choices}
              />
            </div>
          </div>
        );
      })}
      <BlockPicker
        types={types}
        onPick={(type) =>
          onChange([
            ...blocks,
            emptyBlock(type),
          ])
        }
      />
      {picker.element}
    </div>
  );
}

function IconButton({
  label,
  children,
  ...props
}: React.ComponentProps<typeof Button> & {
  label: string;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </Button>
  );
}
