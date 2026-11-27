import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  LinkFields,
} from "../form-kit";

export function AnnouncementForm(props: BlockFormProps) {
  const { p, set, field } = blockFields(props);
  const { block } = props;
  return (
    <div className="flex flex-col gap-3">
      {field("text", "Text")}
      <LinkFields
        id={`${block.id}-link`}
        label="Link"
        value={p.link as CtaLink | undefined}
        onChange={(link) =>
          set({
            link,
          })
        }
      />
    </div>
  );
}
