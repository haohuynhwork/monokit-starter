import { type BlockFormProps, blockFields, Repeater } from "../form-kit";

export function StepsForm(props: BlockFormProps) {
  const { set, list, itemField, heading } = blockFields(props);
  return (
    <div className="flex flex-col gap-3">
      {heading()}
      <Repeater
        items={list("items")}
        onChange={(items) =>
          set({
            items,
          })
        }
        min={2}
        max={8}
        addLabel="Add step"
        newItem={() => ({
          title: "",
        })}
        render={(item, setItem, i) => (
          <div className="flex flex-col gap-2">
            <span className="text-xs text-muted-foreground">Step {i + 1}</span>
            {itemField(item, setItem, "title", "Title")}
            {itemField(item, setItem, "text", "Description", true)}
          </div>
        )}
      />
    </div>
  );
}
