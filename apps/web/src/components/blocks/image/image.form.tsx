import { type BlockFormProps, blockFields } from "../form-kit";

export function ImageForm(props: BlockFormProps) {
  const { field, image } = blockFields(props);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {image("assetKey", "Image", false)}
      {field("alt", "Alt text")}
      {field("caption", "Caption")}
    </div>
  );
}
