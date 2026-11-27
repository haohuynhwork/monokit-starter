import { Button } from "@packages/ui/components/button";
import type { Block } from "@/lib/types";
import { BlockEditor } from "../block-editor";
import { type BlockFormProps, blockFields } from "../form-kit";

export function ColumnsForm(props: BlockFormProps) {
  const { p, set } = blockFields(props);
  const { choices } = props;
  const columns =
    (p.columns as {
      blocks: Block[];
    }[]) ?? [];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-sm">
        Columns:
        {[
          2,
          3,
          4,
        ].map((n) => (
          <Button
            key={n}
            type="button"
            size="sm"
            variant={columns.length === n ? "default" : "outline"}
            onClick={() =>
              set({
                columns: Array.from(
                  {
                    length: n,
                  },
                  (_, i) =>
                    columns[i] ?? {
                      blocks: [],
                    },
                ),
              })
            }
          >
            {n}
          </Button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {columns.map((c, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: columns have no ids
          <div key={i} className="rounded-md border border-dashed p-2">
            <p className="mb-2 text-xs text-muted-foreground">Column {i + 1}</p>
            <BlockEditor
              blocks={c.blocks}
              place="column"
              choices={choices}
              onChange={(blocks) =>
                set({
                  columns: columns.map((col, j) =>
                    j === i
                      ? {
                          blocks,
                        }
                      : col,
                  ),
                })
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
