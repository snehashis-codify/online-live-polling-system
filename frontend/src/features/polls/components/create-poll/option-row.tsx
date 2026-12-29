import { MdCheckBoxOutlineBlank, MdClose, MdRadioButtonUnchecked } from "react-icons/md";
import { createPollInputClass } from "@/features/polls/constants/create-poll.constants";
import type { OptionRowProps } from "@/features/polls/types/create-poll.types";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";

/** One answer option: type icon, text input, remove button */
export function OptionRow({
  option,
  type,
  number,
  onChange,
  onRemove,
  canRemove,
  autoFocus,
}: OptionRowProps) {
  const TypeIcon = type === "radio" ? MdRadioButtonUnchecked : MdCheckBoxOutlineBlank;

  return (
    <li className="flex items-center gap-2.5">
      <TypeIcon aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
      <Input
        value={option.title}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Enter option..."
        aria-label={`Option ${number}`}
        autoFocus={autoFocus}
        className={cn(createPollInputClass, "flex-1 px-3 py-2 text-sm md:text-sm")}
      />
      <button
        type="button"
        onClick={onRemove}
        disabled={!canRemove}
        aria-label={`Remove option ${number}`}
        className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-destructive disabled:pointer-events-none disabled:opacity-40"
      >
        <MdClose className="size-4.5" />
      </button>
    </li>
  );
}
