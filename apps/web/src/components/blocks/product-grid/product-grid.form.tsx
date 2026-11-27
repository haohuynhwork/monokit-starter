import { Field, FieldLabel } from "@packages/ui/components/field";
import { type BlockFormProps, blockFields, selectClass } from "../form-kit";

export function ProductGridForm(props: BlockFormProps) {
  const { p, set, field, number } = blockFields(props);
  const { block, choices } = props;
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="sm:col-span-3">
        {field("title", "Heading (optional, adds a Shop all link)")}
      </div>
      <Field>
        <FieldLabel htmlFor={`${block.id}-cat`}>Product category</FieldLabel>
        <select
          id={`${block.id}-cat`}
          className={selectClass}
          value={String(p.productCategoryId ?? "")}
          onChange={(e) =>
            set({
              productCategoryId: e.target.value || undefined,
            })
          }
        >
          <option value="">All products</option>
          {choices.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      {number("limit", "How many", 48)}
      <Field>
        <FieldLabel htmlFor={`${block.id}-sort`}>Sort</FieldLabel>
        <select
          id={`${block.id}-sort`}
          className={selectClass}
          value={String(p.sort ?? "newest")}
          onChange={(e) =>
            set({
              sort: e.target.value,
            })
          }
        >
          <option value="newest">Newest</option>
          <option value="priceAsc">Price, low to high</option>
          <option value="priceDesc">Price, high to low</option>
        </select>
      </Field>
    </div>
  );
}
