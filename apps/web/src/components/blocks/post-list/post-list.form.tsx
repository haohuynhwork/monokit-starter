import { Field, FieldLabel } from "@packages/ui/components/field";
import { type BlockFormProps, blockFields, selectClass } from "../form-kit";

export function PostListForm(props: BlockFormProps) {
  const { p, set, number } = blockFields(props);
  const { block, choices } = props;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor={`${block.id}-tag`}>Tag</FieldLabel>
        <select
          id={`${block.id}-tag`}
          className={selectClass}
          value={String(p.tagId ?? "")}
          onChange={(e) =>
            set({
              tagId: e.target.value || undefined,
            })
          }
        >
          <option value="">All posts</option>
          {choices.tags.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </Field>
      {number("limit", "How many", 24)}
    </div>
  );
}
