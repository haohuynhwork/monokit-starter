import { Button } from "@packages/ui/components/button";
import { Plus } from "lucide-react";
import { type BlockFormProps, blockFields } from "../form-kit";

export function GalleryForm(props: BlockFormProps) {
  const { p, set } = blockFields(props);
  const { pickImage } = props;
  const keys = (p.assetKeys as string[]) ?? [];
  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-1 text-sm">
        {keys.map((k, i) => (
          <li key={k} className="flex items-center gap-2">
            <span className="truncate font-mono text-xs">{k}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                set({
                  assetKeys: keys.filter((_, j) => j !== i),
                })
              }
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={async () => {
          const key = await pickImage();
          if (key && !keys.includes(key)) {
            set({
              assetKeys: [
                ...keys,
                key,
              ],
            });
          }
        }}
      >
        <Plus /> Add image
      </Button>
    </div>
  );
}
