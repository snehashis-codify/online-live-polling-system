import { primaryButtonClass } from "@/features/polls/constants/create-poll.constants";
import { outlineButtonClass } from "@/features/polls/constants/dashboard-classes";
import type { CreatePollActionsProps } from "@/features/polls/types/create-poll.types";
import { cn } from "@/shared/lib/utils";

/** "Save as Draft" + the filled submit button. Mockup only: neither saves yet. */
export function CreatePollActions({ submitLabel }: CreatePollActionsProps) {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <button type="button" className={cn(outlineButtonClass, "bg-secondary px-5 py-2.5 dark:hover:bg-border")}>
        Save as Draft
      </button>
      <button type="button" className={primaryButtonClass}>
        {submitLabel}
      </button>
    </div>
  );
}
