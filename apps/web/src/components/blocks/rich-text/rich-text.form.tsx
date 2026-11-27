import { RichTextEditor } from "@/components/rich-text-editor";
import { type BlockFormProps, blockFields } from "../form-kit";

export function RichTextForm(props: BlockFormProps) {
  const { p, set } = blockFields(props);
  const { block } = props;
  return (
    <RichTextEditor
      name={`block-${block.id}`}
      initialValue={String(p.html ?? "")}
      height={280}
      onChange={(html) =>
        set({
          html,
        })
      }
    />
  );
}
