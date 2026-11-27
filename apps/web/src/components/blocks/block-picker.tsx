import { Button } from "@packages/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@packages/ui/components/dialog";
import { Input } from "@packages/ui/components/input";
import { Plus, Search } from "lucide-react";
import { useState } from "react";
import type { BlockType } from "@/lib/types";
import { BLOCK_GROUPS, BLOCKS } from "./registry";

// The "Add block" dialog: block types grouped, with a short description
// and a search box; picking one adds it

export function BlockPicker({
  types,
  onPick,
}: {
  types: BlockType[];
  onPick: (type: BlockType) => void;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const shown = types.filter((t) => {
    const info = BLOCKS[t];
    return (
      !query ||
      `${info.label} ${info.description} ${info.group}`
        .toLowerCase()
        .includes(query)
    );
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        setQ("");
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="w-full border-dashed"
        >
          <Plus /> Add block
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Add a block</DialogTitle>
          <DialogDescription>
            Pick a section to add at the end; you can move it afterwards.
          </DialogDescription>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            placeholder="Search blocks"
            className="pl-8"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              const first = shown[0];
              if (e.key === "Enter" && first) {
                e.preventDefault();
                onPick(first);
                setOpen(false);
              }
            }}
          />
        </div>
        {shown.length === 0 && (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No block matches “{q}”.
          </p>
        )}
        {BLOCK_GROUPS.map((group) => {
          const inGroup = shown.filter((t) => BLOCKS[t].group === group);
          if (!inGroup.length) {
            return null;
          }
          return (
            <section key={group} className="flex flex-col gap-2">
              <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {group}
              </h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {inGroup.map((t) => {
                  const { label, description, icon: Icon } = BLOCKS[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        onPick(t);
                        setOpen(false);
                      }}
                      className="flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:border-primary hover:bg-primary/5 focus-visible:border-primary focus-visible:outline-none"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-medium">{label}</span>
                        <span className="text-xs text-muted-foreground">
                          {description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </DialogContent>
    </Dialog>
  );
}
