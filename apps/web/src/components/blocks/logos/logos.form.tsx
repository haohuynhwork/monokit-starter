import { Button } from "@packages/ui/components/button";
import { ImageIcon, X } from "lucide-react";
import { type BlockFormProps, blockFields } from "../form-kit";

export function LogosForm(props: BlockFormProps) {
  const { set, list, heading } = blockFields(props);
  const { pickImage } = props;
  const keys = list("assetKeys") as unknown as string[];
  return (
    <div className="flex flex-col gap-3">
      {heading(false)}
      <div className="flex flex-wrap gap-2">
        {keys.map((k, i) => (
          <span
            key={k}
            className="flex items-center gap-1 rounded-md border py-1 pr-1 pl-2 font-mono text-xs"
          >
            <span className="max-w-48 truncate">{k}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove"
              onClick={() =>
                set({
                  assetKeys: keys.filter((_, j) => j !== i),
                })
              }
            >
              <X />
            </Button>
          </span>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        disabled={keys.length >= 24}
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
        <ImageIcon /> Add logo
      </Button>
    </div>
  );
}
