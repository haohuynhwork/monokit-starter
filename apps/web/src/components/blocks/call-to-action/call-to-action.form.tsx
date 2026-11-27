import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  LinkFields,
} from "../form-kit";

export function CallToActionForm(props: BlockFormProps) {
  const { p, set, field } = blockFields(props);
  const { block } = props;
  return (
    <div className="flex flex-col gap-3">
      {field("title", "Title")}
      {field("text", "Text", true)}
      <div className="grid gap-3 sm:grid-cols-2">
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
    </div>
  );
}
