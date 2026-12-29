import { useId } from "react";
import { useFormContext } from "react-hook-form";
import { MdCheckBoxOutlineBlank, MdClose, MdRadioButtonUnchecked } from "react-icons/md";
import { createPollInputClass } from "@/features/polls/constants/create-poll.constants";
import { useRegisterField } from "@/features/polls/hooks/use-register-field";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import type { OptionRowProps } from "@/features/polls/types/create-poll.types";
import { Button } from "@/shared/components/ui/button";
import { FieldError } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";

/** One answer option: type icon, text input, remove button */
export function OptionRow({ questionIndex, index, type, onRemove, canRemove }: OptionRowProps) {
  const errorId = useId();
  const registerField = useRegisterField();
  const {
    formState: { errors },
  } = useFormContext<CreatePollForm>();
  const error = errors.questions?.[questionIndex]?.options?.[index]?.title;
  const TypeIcon = type === "radio" ? MdRadioButtonUnchecked : MdCheckBoxOutlineBlank;

  return (
    <li>
      <div className="flex items-center gap-2.5">
        <TypeIcon aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
        <Input
          {...registerField(`questions.${questionIndex}.options.${index}.title`)}
          placeholder="Enter option..."
          aria-label={`Option ${index + 1}`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(createPollInputClass, "flex-1 px-3 py-2 text-sm md:text-sm")}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onRemove}
          disabled={!canRemove}
          aria-label={`Remove option ${index + 1}`}
          className="rounded-lg text-muted-foreground hover:bg-accent hover:text-destructive dark:hover:bg-accent"
        >
          <MdClose className="size-4.5" />
        </Button>
      </div>
      <FieldError id={errorId} errors={[error]} className="mt-1 pl-7" />
    </li>
  );
}
