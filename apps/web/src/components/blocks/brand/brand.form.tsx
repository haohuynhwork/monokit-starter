import { type BlockFormProps, blockFields } from "../form-kit";

export function BrandForm(props: BlockFormProps) {
  const { field } = blockFields(props);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {field("name", "Name (empty: Monokit)")}
      {field("text", "Short text", true)}
    </div>
  );
}
