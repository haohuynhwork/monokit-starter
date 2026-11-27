import { Button } from "@packages/ui/components/button";
import { Field, FieldLabel } from "@packages/ui/components/field";
import { Input } from "@packages/ui/components/input";
import { Textarea } from "@packages/ui/components/textarea";
import { ArrowDown, ArrowUp, ImageIcon, Plus, X } from "lucide-react";
import type { Block, Category, PostTag } from "@/lib/types";
import { withBase } from "@/lib/url";

// Helpers shared by the blocks' panel forms (<type>/<type>.form.tsx).
// Limits mirror pages/domain/block-types.ts; the api checks again. Admin
// only: never import from a view.

type Props = Record<string, unknown>;
export type Item = Record<string, unknown>;
export type CtaLink = {
  label: string;
  href: string;
};

// What data blocks pick from
export type BlockChoices = {
  categories: Category[];
  tags: PostTag[];
};

export type BlockFormProps = {
  block: Block;
  onChange: (block: Block) => void;
  // Opens the media picker; resolves to the picked file's key
  pickImage: () => Promise<string | null>;
  choices: BlockChoices;
};

// Mirrors BLOCK_ICONS in the api
export const ICON_NAMES = [
  "sparkles",
  "zap",
  "shield",
  "truck",
  "heart",
  "star",
  "globe",
  "lock",
  "gift",
  "leaf",
  "clock",
  "chart",
  "users",
  "headphones",
  "package",
  "credit-card",
  "check",
  "rocket",
] as const;

export const selectClass =
  "h-8 w-full rounded-lg border border-input bg-transparent px-2 text-sm";

// Field builders bound to one block's props
export function blockFields({ block, onChange, pickImage }: BlockFormProps) {
  const p = block.props;
  const set = (changes: Props) =>
    onChange({
      ...block,
      props: {
        ...p,
        ...changes,
      },
    });
  const field = (name: string, label: string, multiline = false) => (
    <TextField
      id={`${block.id}-${name}`}
      label={label}
      value={p[name]}
      multiline={multiline}
      onChange={(v) =>
        set({
          [name]: v,
        })
      }
    />
  );
  // A picked image key; `clearable` adds a Clear button for optional images
  const image = (name: string, label: string, clearable = true) => (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex gap-2">
        <Input
          value={String(p[name] ?? "")}
          placeholder="Pick a public image"
          readOnly
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={async () => {
            const key = await pickImage();
            if (key) {
              set({
                [name]: key,
              });
            }
          }}
        >
          <ImageIcon /> Pick
        </Button>
        {p[name] !== undefined && clearable && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              set({
                [name]: undefined,
              })
            }
          >
            Clear
          </Button>
        )}
      </div>
    </Field>
  );
  const number = (name: string, label: string, max: number) => (
    <Field>
      <FieldLabel htmlFor={`${block.id}-${name}`}>{label}</FieldLabel>
      <Input
        id={`${block.id}-${name}`}
        type="number"
        value={Number(p[name] ?? 1)}
        onChange={(e) =>
          set({
            // Kept within 1..max (no min/max attributes; the api checks too)
            [name]: Math.min(max, Math.max(1, Number(e.target.value) || 1)),
          })
        }
      />
    </Field>
  );
  const list = (name: string) =>
    Array.isArray(p[name]) ? (p[name] as Item[]) : [];
  const itemField = (
    item: Item,
    setItem: (c: Item) => void,
    name: string,
    label: string,
    multiline = false,
  ) => (
    <Textarea
      aria-label={label}
      placeholder={label}
      rows={multiline ? 2 : 1}
      className={multiline ? "" : "min-h-0 resize-none"}
      value={String(item[name] ?? "")}
      onChange={(e) =>
        setItem({
          [name]: e.target.value || undefined,
        })
      }
    />
  );
  const heading = (withSubtitle = true) => (
    <div className="grid gap-3 sm:grid-cols-2">
      {field("title", "Title")}
      {withSubtitle && field("subtitle", "Subtitle")}
    </div>
  );
  return {
    p,
    set,
    field,
    image,
    number,
    list,
    itemField,
    heading,
  };
}

// A text input bound to obj[name]; an empty value removes optional fields
export function TextField({
  id,
  label,
  value,
  onChange,
  multiline,
  placeholder,
}: {
  id: string;
  label: string;
  value: unknown;
  onChange: (v: string | undefined) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  const Control = multiline ? Textarea : Input;
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Control
        id={id}
        value={String(value ?? "")}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value || undefined)}
      />
    </Field>
  );
}

// Button text + link, dropped when both are empty
export function LinkFields({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: CtaLink | undefined;
  onChange: (v: CtaLink | undefined) => void;
}) {
  const set = (changes: Partial<CtaLink>) => {
    const next = {
      label: "",
      href: "",
      ...value,
      ...changes,
    };
    onChange(next.label || next.href ? next : undefined);
  };
  return (
    <div className="grid grid-cols-2 gap-2">
      <Field>
        <FieldLabel htmlFor={`${id}-label`}>{label} text</FieldLabel>
        <Input
          id={`${id}-label`}
          value={value?.label ?? ""}
          onChange={(e) =>
            set({
              label: e.target.value,
            })
          }
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-href`}>{label} link</FieldLabel>
        <Input
          id={`${id}-href`}
          value={value?.href ?? ""}
          placeholder="/shop/products"
          onChange={(e) =>
            set({
              href: e.target.value,
            })
          }
        />
      </Field>
    </div>
  );
}

// A square thumbnail that opens the media picker
export function ImagePick({
  value,
  onPick,
}: {
  value: string;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-md border border-dashed bg-muted/40 text-xs text-muted-foreground hover:border-primary"
    >
      {value ? (
        <img
          src={withBase(`/serve/${value}`)}
          alt=""
          className="size-full object-cover"
        />
      ) : (
        <span className="flex flex-col items-center gap-1">
          <ImageIcon className="size-5" />
          Pick image
        </span>
      )}
    </button>
  );
}

// A list of items with add, remove and reorder
export function Repeater({
  items,
  onChange,
  max,
  min = 1,
  addLabel,
  newItem,
  render,
}: {
  items: Item[];
  onChange: (items: Item[]) => void;
  max: number;
  min?: number;
  addLabel: string;
  newItem: () => Item;
  render: (
    item: Item,
    set: (changes: Item) => void,
    i: number,
  ) => React.ReactNode;
}) {
  const move = (i: number, by: number) => {
    const next = [
      ...items,
    ];
    const [it] = next.splice(i, 1);
    if (it) {
      next.splice(i + by, 0, it);
    }
    onChange(next);
  };
  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: items have no ids
        <div key={i} className="flex gap-2 rounded-md border p-2">
          <div className="min-w-0 flex-1">
            {render(
              item,
              (changes) =>
                onChange(
                  items.map((it, j) =>
                    j === i
                      ? {
                          ...it,
                          ...changes,
                        }
                      : it,
                  ),
                ),
              i,
            )}
          </div>
          <div className="flex flex-col">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Move up"
              disabled={i === 0}
              onClick={() => move(i, -1)}
            >
              <ArrowUp />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Move down"
              disabled={i === items.length - 1}
              onClick={() => move(i, 1)}
            >
              <ArrowDown />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove"
              disabled={items.length <= min}
              onClick={() => onChange(items.filter((_, j) => j !== i))}
            >
              <X />
            </Button>
          </div>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        disabled={items.length >= max}
        onClick={() =>
          onChange([
            ...items,
            newItem(),
          ])
        }
      >
        <Plus /> {addLabel}
      </Button>
    </div>
  );
}
