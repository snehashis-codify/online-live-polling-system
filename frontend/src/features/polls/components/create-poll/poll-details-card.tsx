import { useFormContext } from "react-hook-form";
import {
  accessChoices,
  createPollCardClass,
  createPollInputClass,
} from "@/features/polls/constants/create-poll.constants";
import { useRegisterField } from "@/features/polls/hooks/use-register-field";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import { FieldError } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";

/** Poll title and who can answer it */
export function PollDetailsCard() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CreatePollForm>();
  const registerField = useRegisterField();

  return (
    <section aria-label="Poll details" className={createPollCardClass}>
      <div className="mb-6">
        <label htmlFor="poll-title" className="mb-2 block text-sm font-medium">
          Poll Title
        </label>
        <Input
          id="poll-title"
          {...registerField("title")}
          placeholder="Enter a clear, descriptive title for your poll..."
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "poll-title-error" : undefined}
          className={cn(createPollInputClass, "px-3.5 py-2.5 text-base md:text-base")}
        />
        <FieldError id="poll-title-error" errors={[errors.title]} className="mt-1.5" />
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
                {...register("responseMode")}
                value={choice.value}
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
