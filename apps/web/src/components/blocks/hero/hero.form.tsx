import { Field, FieldLabel } from "@packages/ui/components/field";
import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  LinkFields,
  selectClass,
} from "../form-kit";

export function HeroForm(props: BlockFormProps) {
  const { p, set, field, image } = blockFields(props);
  const { block } = props;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {field("eyebrow", "Eyebrow (small line above the title)")}
      <Field>
        <FieldLabel htmlFor={`${block.id}-variant`}>Style</FieldLabel>
        <select
          id={`${block.id}-variant`}
          className={selectClass}
          value={String(p.variant ?? "overlay")}
          onChange={(e) =>
            set({
              variant: e.target.value,
            })
          }
        >
          <option value="overlay">Text on the image</option>
          <option value="split">Image beside the text</option>
          <option value="centered">Centered, no image</option>
        </select>
      </Field>
      {field("title", "Title")}
      {field("subtitle", "Subtitle")}
      {image("imageKey", "Image")}
      <div />
      <LinkFields
        id={`${block.id}-cta`}
        label="Button"
        value={p.cta as CtaLink | undefined}
        onChange={(cta) =>
          set({
            cta,
          })
        }
      />
      <LinkFields
        id={`${block.id}-cta2`}
        label="Second button"
        value={p.secondaryCta as CtaLink | undefined}
        onChange={(secondaryCta) =>
          set({
            secondaryCta,
          })
        }
      />
    </div>
  );
}
