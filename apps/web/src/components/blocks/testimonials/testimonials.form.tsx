import { type BlockFormProps, blockFields, Repeater } from "../form-kit";

export function TestimonialsForm(props: BlockFormProps) {
  const { set, list, itemField, heading } = blockFields(props);
  return (
    <div className="flex flex-col gap-3">
      {heading(false)}
      <Repeater
        items={list("items")}
        onChange={(items) =>
          set({
            items,
          })
        }
        max={12}
        addLabel="Add testimonial"
        newItem={() => ({
          quote: "",
          name: "",
        })}
        render={(item, setItem) => (
          <div className="flex flex-col gap-2">
            {itemField(item, setItem, "quote", "Quote", true)}
            <div className="grid gap-2 sm:grid-cols-2">
              {itemField(item, setItem, "name", "Name")}
              {itemField(item, setItem, "role", "Role or city")}
            </div>
          </div>
        )}
      />
    </div>
  );
}
