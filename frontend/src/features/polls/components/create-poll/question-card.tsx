import { Controller, useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { MdAdd, MdDeleteOutline, MdErrorOutline } from "react-icons/md";
import { OptionRow } from "@/features/polls/components/create-poll/option-row";
import {
  MIN_OPTIONS,
  createPollCardClass,
  createPollInputClass,
  questionTypes,
} from "@/features/polls/constants/create-poll.constants";
import { segmentClass, segmentGroupClass } from "@/features/polls/constants/dashboard-classes";
import { useRegisterField } from "@/features/polls/hooks/use-register-field";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import type { QuestionCardProps } from "@/features/polls/types/create-poll.types";
import { Button } from "@/shared/components/ui/button";
import { FieldError } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Switch } from "@/shared/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/ui/toggle-group";
import { cn } from "@/shared/lib/utils";

/** One question: type toggle, required switch, question text, answer options */
export function QuestionCard({ index, onRemove, canRemove }: QuestionCardProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext<CreatePollForm>();
  const registerField = useRegisterField();
  const options = useFieldArray({ control, name: `questions.${index}.options` });
  const questionType = useWatch({ control, name: `questions.${index}.questionType` });

  const number = index + 1;
  const titleError = errors.questions?.[index]?.questionTitle;
  const titleErrorId = `question-${number}-title-error`;
  // Counted here, not read from `errors`, so the message appears and clears as rows change.
  // The schema has the same rule and blocks the submit.
  const tooFewOptions = options.fields.length < MIN_OPTIONS;
  const optionsErrorId = `question-${number}-options-error`;

  return (
    <section
      aria-label={`Question ${number}`}
      className={cn(createPollCardClass, tooFewOptions && "border-destructive/40 dark:border-destructive/70")}
    >
      {/* Header: number, type toggle, required switch, remove button */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-semibold">Question {number}</h2>
          <Controller
            control={control}
            name={`questions.${index}.questionType`}
            render={({ field }) => (
              <ToggleGroup
                aria-label="Question type"
                value={[field.value]}
                // Clicking the selected type gives an empty array; ignore it so one stays selected
                onValueChange={([type]) => type && field.onChange(type)}
                spacing={1}
                className={cn(segmentGroupClass, "rounded-lg")}
              >
                {questionTypes.map((type) => (
                  <ToggleGroupItem
                    key={type.value}
                    value={type.value}
                    className={cn(
                      segmentClass,
                      "h-auto rounded-md px-3 py-1 text-xs hover:bg-transparent",
                      "aria-pressed:border-border aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-xs",
                    )}
                  >
                    {type.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            )}
          />
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
            <span className="text-sm font-medium text-muted-foreground">Required</span>
            <Controller
              control={control}
              name={`questions.${index}.isMandatory`}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                  onBlur={field.onBlur}
                />
              )}
            />
          </label>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onRemove}
            disabled={!canRemove}
            aria-label={`Remove question ${number}`}
            className="rounded-lg text-muted-foreground hover:bg-accent hover:text-destructive dark:hover:bg-accent"
          >
            <MdDeleteOutline className="size-4.5" />
          </Button>
        </div>
      </div>

      {/* Question text */}
      <div className="mb-4">
        <Input
          {...registerField(`questions.${index}.questionTitle`)}
          placeholder="Ask your question..."
          aria-label={`Question ${number} text`}
          aria-invalid={!!titleError}
          aria-describedby={titleError ? titleErrorId : undefined}
          className={cn(createPollInputClass, "px-3.5 py-2.5 text-base md:text-base")}
        />
        <FieldError id={titleErrorId} errors={[titleError]} className="mt-1.5" />
      </div>

      {/* Answer options */}
      <ul
        className="space-y-2.5"
        aria-label="Answer options"
        aria-describedby={tooFewOptions ? optionsErrorId : undefined}
      >
        {options.fields.map((option, optionIndex) => (
          <OptionRow
            key={option.id}
            questionIndex={index}
            index={optionIndex}
            type={questionType}
            onRemove={() => options.remove(optionIndex)}
            canRemove={options.fields.length > 1}
          />
        ))}
      </ul>

      {tooFewOptions && (
        <div
          id={optionsErrorId}
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
        >
          <MdErrorOutline aria-hidden="true" className="size-4.5 shrink-0" />
          Too few options: Please add at least {MIN_OPTIONS} answer options.
        </div>
      )}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        // append also focuses the new option's input
        onClick={() => options.append({ title: "" })}
        className="mt-3 gap-1.5 rounded-lg px-3 text-primary hover:bg-primary/15 hover:text-primary dark:hover:bg-primary/15"
      >
        <MdAdd aria-hidden="true" className="size-4.5" />
        Add option
      </Button>
    </section>
  );
}
