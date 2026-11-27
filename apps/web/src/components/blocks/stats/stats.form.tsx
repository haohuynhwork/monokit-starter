import { type BlockFormProps, blockFields, Repeater } from "../form-kit";

export function StatsForm(props: BlockFormProps) {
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
        max={6}
        addLabel="Add number"
        newItem={() => ({
          value: "",
          label: "",
        })}
        render={(item, setItem) => (
          <div className="grid gap-2 sm:grid-cols-[8rem_1fr]">
            {itemField(item, setItem, "value", "Value (e.g. 10k+)")}
            {itemField(item, setItem, "label", "Label")}
          </div>
        )}
      />
    </div>
  );
}
