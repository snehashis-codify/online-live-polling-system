import {
  accessChoices,
  createPollCardClass,
  createPollInputClass,
} from "@/features/polls/constants/create-poll.constants";
import type { PollDetailsCardProps } from "@/features/polls/types/create-poll.types";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";

/** Poll title and who can answer it */
export function PollDetailsCard({
  title,
  onTitleChange,
  responseMode,
  onResponseModeChange,
}: PollDetailsCardProps) {
  return (
    <section aria-label="Poll details" className={createPollCardClass}>
      <div className="mb-6">
        <label htmlFor="poll-title" className="mb-2 block text-sm font-medium">
          Poll Title
        </label>
        <Input
          id="poll-title"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Enter a clear, descriptive title for your poll..."
          className={cn(createPollInputClass, "px-3.5 py-2.5 text-base md:text-base")}
        />
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium">Access Choice</legend>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {accessChoices.map((choice) => (
            // Native radio (visually hidden); the card styles itself from its checked state
            <label
              key={choice.value}
              className="group flex cursor-pointer items-start gap-3.5 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60 has-checked:border-primary has-checked:bg-primary/5 dark:has-checked:bg-primary/10 has-checked:ring-1 has-checked:ring-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="response-mode"
                value={choice.value}
                checked={responseMode === choice.value}
                onChange={() => onResponseModeChange(choice.value)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground bg-card group-has-checked:border-primary dark:bg-muted"
              >
                <span className="hidden size-2.5 rounded-full bg-primary group-has-checked:block" />
              </span>
              <span>
                <span className="block font-semibold">{choice.label}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {choice.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
