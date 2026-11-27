import { Field, FieldLabel } from "@packages/ui/components/field";
import {
  type BlockFormProps,
  blockFields,
  ICON_NAMES,
  Repeater,
  selectClass,
} from "../form-kit";

export function FeaturesForm(props: BlockFormProps) {
  const { p, set, list, itemField, heading } = blockFields(props);
  const { block } = props;
  return (
    <div className="flex flex-col gap-3">
      {heading()}
      <Field className="w-40">
        <FieldLabel htmlFor={`${block.id}-columns`}>Columns</FieldLabel>
        <select
          id={`${block.id}-columns`}
          className={selectClass}
          value={Number(p.columns ?? 3)}
          onChange={(e) =>
            set({
              columns: Number(e.target.value),
            })
          }
        >
          {[
            2,
            3,
            4,
          ].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </Field>
      <Repeater
        items={list("items")}
        onChange={(items) =>
          set({
            items,
          })
        }
        max={12}
        addLabel="Add feature"
        newItem={() => ({
          icon: "sparkles",
          title: "",
        })}
        render={(item, setItem) => (
          <div className="grid gap-2 sm:grid-cols-[9rem_1fr]">
            <select
              aria-label="Icon"
              className={selectClass}
              value={String(item.icon ?? "sparkles")}
              onChange={(e) =>
                setItem({
                  icon: e.target.value,
                })
              }
            >
              {ICON_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            {itemField(item, setItem, "title", "Title")}
            <div className="sm:col-span-2">
              {itemField(item, setItem, "text", "Description", true)}
            </div>
          </div>
        )}
      />
    </div>
  );
}
