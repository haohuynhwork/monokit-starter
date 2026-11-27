import { Textarea } from "@packages/ui/components/textarea";
import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  LinkFields,
  Repeater,
} from "../form-kit";

export function PricingForm(props: BlockFormProps) {
  const { set, list, itemField, heading } = blockFields(props);
  const { block } = props;
  return (
    <div className="flex flex-col gap-3">
      {heading()}
      <Repeater
        items={list("plans")}
        onChange={(plans) =>
          set({
            plans,
          })
        }
        max={4}
        addLabel="Add plan"
        newItem={() => ({
          name: "",
          price: "",
          features: [],
        })}
        render={(plan, setPlan, i) => (
          <div className="flex flex-col gap-2">
            <div className="grid gap-2 sm:grid-cols-3">
              {itemField(plan, setPlan, "name", "Plan name")}
              {itemField(plan, setPlan, "price", "Price (e.g. $19)")}
              {itemField(plan, setPlan, "period", "Period (e.g. / month)")}
            </div>
            {itemField(plan, setPlan, "description", "Short description")}
            <Textarea
              aria-label="Features, one per line"
              placeholder="Features, one per line"
              value={((plan.features as string[]) ?? []).join("\n")}
              onChange={(e) =>
                setPlan({
                  // Blank lines are kept while typing, dropped on save below
                  features: e.target.value.split("\n"),
                })
              }
              onBlur={(e) =>
                setPlan({
                  features: e.target.value
                    .split("\n")
                    .map((f) => f.trim())
                    .filter(Boolean),
                })
              }
            />
            <LinkFields
              id={`${block.id}-plan-${i}`}
              label="Button"
              value={plan.cta as CtaLink | undefined}
              onChange={(cta) =>
                setPlan({
                  cta,
                })
              }
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={plan.highlighted === true}
                onChange={(e) =>
                  setPlan({
                    highlighted: e.target.checked || undefined,
                  })
                }
              />
              Highlight as most popular
            </label>
          </div>
        )}
      />
    </div>
  );
}
