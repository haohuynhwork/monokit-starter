import { Button } from "@packages/ui/components/button";
import { Input } from "@packages/ui/components/input";
import { Textarea } from "@packages/ui/components/textarea";
import { Plus } from "lucide-react";
import { type BlockFormProps, blockFields } from "../form-kit";

export function FaqForm(props: BlockFormProps) {
  const { p, set } = blockFields(props);
  const items =
    (p.items as {
      question: string;
      answer: string;
    }[]) ?? [];
  const setItem = (i: number, changes: Partial<(typeof items)[number]>) =>
    set({
      items: items.map((it, j) =>
        j === i
          ? {
              ...it,
              ...changes,
            }
          : it,
      ),
    });
  return (
    <div className="flex flex-col gap-3">
      {items.map((it, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: items have no ids
        <div key={i} className="flex flex-col gap-2 rounded-md border p-2">
          <Input
            aria-label="Question"
            placeholder="Question"
            value={it.question}
            onChange={(e) =>
              setItem(i, {
                question: e.target.value,
              })
            }
          />
          <Textarea
            aria-label="Answer"
            placeholder="Answer"
            value={it.answer}
            onChange={(e) =>
              setItem(i, {
                answer: e.target.value,
              })
            }
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="self-end"
            onClick={() =>
              set({
                items: items.filter((_, j) => j !== i),
              })
            }
          >
            Remove
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() =>
          set({
            items: [
              ...items,
              {
                question: "",
                answer: "",
              },
            ],
          })
        }
      >
        <Plus /> Add question
      </Button>
    </div>
  );
}
