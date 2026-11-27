import { type BlockFormProps, blockFields } from "../form-kit";

export function ContactFormForm(props: BlockFormProps) {
  const { p, set, field } = blockFields(props);
  const fields = (p.fields as string[]) ?? [];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {field("title", "Title")}
        {field("to", "Send to (empty: the site's sender address)")}
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        {[
          "name",
          "email",
          "phone",
          "subject",
          "message",
        ].map((f) => (
          <label key={f} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={fields.includes(f)}
              onChange={(e) =>
                set({
                  fields: e.target.checked
                    ? [
                        ...fields,
                        f,
                      ]
                    : fields.filter((x) => x !== f),
                })
              }
            />
            {f}
          </label>
        ))}
      </div>
    </div>
  );
}
