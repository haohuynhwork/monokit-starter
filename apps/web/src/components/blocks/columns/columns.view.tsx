import type { Block } from "@/lib/types";
import { BlockList } from "../block-list";
import { type BlockViewProps, items } from "../view-kit";

// Each column is a block list of its own
export function Columns({ block }: BlockViewProps) {
  const columns = items<{
    blocks: Block[];
  }>(block.props.columns);
  return (
    <div
      className="grid gap-8 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
      style={
        {
          "--cols": columns.length,
        } as React.CSSProperties
      }
    >
      {columns.map((c, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: columns have no ids
        <BlockList key={i} blocks={c.blocks} gap="gap-6" />
      ))}
    </div>
  );
}
