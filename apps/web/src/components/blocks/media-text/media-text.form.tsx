import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  ImagePick,
  LinkFields,
  selectClass,
} from "../form-kit";

export function MediaTextForm(props: BlockFormProps) {
  const { p, set, field } = blockFields(props);
  const { block, pickImage } = props;
  return (
    <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
      <div className="flex flex-col gap-2">
        <ImagePick
          value={String(p.imageKey ?? "")}
          onPick={async () => {
            const key = await pickImage();
            if (key) {
              set({
                imageKey: key,
              });
            }
          }}
        />
        <select
          aria-label="Image side"
          className={selectClass}
          value={String(p.side ?? "left")}
          onChange={(e) =>
            set({
              side: e.target.value,
            })
          }
        >
          <option value="left">Image on the left</option>
          <option value="right">Image on the right</option>
        </select>
      </div>
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          {field("eyebrow", "Small label")}
          {field("title", "Title")}
        </div>
        {field("text", "Text", true)}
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
      </div>
    </div>
  );
}
