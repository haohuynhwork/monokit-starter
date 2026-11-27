import { Button } from "@packages/ui/components/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@packages/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@packages/ui/components/popover";
import { cn } from "@packages/ui/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { toQuery } from "@/lib/search";
import type { User } from "@/lib/types";

type Picked = Pick<User, "id" | "displayName" | "email">;

// Picks a user by name or email, searching GET /users (needs user:manage)
export function UserPicker({
  value,
  onChange,
  placeholder = "Any user",
  className,
}: {
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Picked[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Picked | null>(null);

  // The label for an id that came from the URL; a deleted user (404) shows
  // by id
  useEffect(() => {
    if (!value || selected?.id === value) {
      return;
    }
    let live = true;
    void api<Picked>(`/users/${value}`).then((res) => {
      if (live) {
        setSelected(
          res.status === "success" && res.data
            ? res.data
            : {
                id: value,
                displayName: `User #${value}`,
                email: "",
              },
        );
      }
    });
    return () => {
      live = false;
    };
  }, [
    value,
    selected?.id,
  ]);

  // Debounced search while the list is open
  useEffect(() => {
    if (!open) {
      return;
    }
    let live = true;
    setLoading(true);
    const timer = setTimeout(async () => {
      const res = await api<Picked[]>(
        `/users${toQuery({
          q: q.trim() || undefined,
          limit: 10,
        })}`,
      );
      if (live) {
        setResults(res.status === "success" && res.data ? res.data : []);
        setLoading(false);
      }
    }, 250);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [
    open,
    q,
  ]);

  const label = value ? selected?.displayName : null;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-label="User"
          className={cn(
            "justify-between bg-transparent font-normal dark:bg-input/30",
            className,
          )}
        >
          <span className={cn("truncate", !label && "text-muted-foreground")}>
            {label ?? placeholder}
          </span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="start">
        {/* The api searches; cmdk must not filter again */}
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Name or email…"
            value={q}
            onValueChange={setQ}
          />
          <CommandList>
            <CommandEmpty>{loading ? "Searching…" : "No users."}</CommandEmpty>
            <CommandGroup>
              {value && (
                <CommandItem
                  value="__any"
                  onSelect={() => {
                    onChange(null);
                    setOpen(false);
                  }}
                  className="text-muted-foreground"
                >
                  {placeholder}
                </CommandItem>
              )}
              {results.map((u) => (
                <CommandItem
                  key={u.id}
                  value={u.id}
                  onSelect={() => {
                    setSelected(u);
                    onChange(u.id);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(u.id === value ? "opacity-100" : "opacity-0")}
                  />
                  <div className="min-w-0">
                    <div className="truncate">{u.displayName}</div>
                    <div className="truncate text-xs text-muted-foreground">
                      {u.email}
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
