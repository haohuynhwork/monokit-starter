import { Plus } from "lucide-react";
import { type BlockViewProps, items } from "../view-kit";

export function Faq({ block }: BlockViewProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      {items<{
        question: string;
        answer: string;
      }>(block.props.items).map((item, i) => (
        <details
          // biome-ignore lint/suspicious/noArrayIndexKey: FAQ items have no ids
          key={i}
          className="group rounded-2xl border bg-card px-6 py-4 transition open:border-primary/60 open:shadow-lg open:shadow-primary/10"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-secondary transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="mt-3 whitespace-pre-line text-muted-foreground">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
