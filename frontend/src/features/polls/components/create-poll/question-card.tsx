import { useState } from "react";
import { MdAdd, MdErrorOutline } from "react-icons/md";
import { OptionRow } from "@/features/polls/components/create-poll/option-row";
import {
  MIN_OPTIONS,
  createPollCardClass,
  createPollInputClass,
  questionTypes,
} from "@/features/polls/constants/create-poll.constants";
import {
  segmentActiveClass,
  segmentClass,
  segmentGroupClass,
} from "@/features/polls/constants/dashboard-classes";
import type { QuestionCardProps } from "@/features/polls/types/create-poll.types";
import { Input } from "@/shared/components/ui/input";
import { Switch } from "@/shared/components/ui/switch";
import { cn } from "@/shared/lib/utils";

/** One question: type toggle, required switch, question text, answer options */
export function QuestionCard({
  question,
  number,
  onChange,
  onOptionChange,
  onAddOption,
  onRemoveOption,
}: QuestionCardProps) {
  // Set after "Add option" so only the newly mounted row grabs focus
  const [focusNewOption, setFocusNewOption] = useState(false);
  const tooFewOptions = question.options.length < MIN_OPTIONS;
  const errorId = `${question.id}-options-error`;

  return (
    <section
      aria-label={`Question ${number}`}
      className={cn(createPollCardClass, tooFewOptions && "border-destructive/40 dark:border-destructive/70")}
    >
      {/* Header: number, type toggle, required switch */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-semibold">Question {number}</h2>
          <div role="group" aria-label="Question type" className={cn(segmentGroupClass, "rounded-lg")}>
            {questionTypes.map((type) => {
              const active = question.type === type.value;
              return (
                <button
                  key={type.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ type: type.value })}
                  className={cn(segmentClass, "rounded-md px-3 py-1 text-xs", active && segmentActiveClass)}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
          <span className="text-sm font-medium text-muted-foreground">Required</span>
          <Switch
            checked={question.required}
            onCheckedChange={(required) => onChange({ required })}
          />
        </label>
      </div>

      {/* Question text */}
      <Input
        value={question.title}
        onChange={(event) => onChange({ title: event.target.value })}
        placeholder="Ask your question..."
        aria-label={`Question ${number} text`}
        className={cn(createPollInputClass, "mb-4 px-3.5 py-2.5 text-base md:text-base")}
      />

      {/* Answer options */}
      <ul
        className="space-y-2.5"
        aria-label="Answer options"
        aria-describedby={tooFewOptions ? errorId : undefined}
      >
        {question.options.map((option, index) => (
          <OptionRow
            key={option.id}
            option={option}
            type={question.type}
            number={index + 1}
            onChange={(title) => onOptionChange(option.id, title)}
            onRemove={() => onRemoveOption(option.id)}
            canRemove={question.options.length > 1}
            autoFocus={focusNewOption && index === question.options.length - 1}
          />
        ))}
      </ul>

      {tooFewOptions && (
        <div
          id={errorId}
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
        >
          <MdErrorOutline aria-hidden="true" className="size-4.5 shrink-0" />
          Too few options: Please add at least {MIN_OPTIONS} answer options.
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setFocusNewOption(true);
          onAddOption();
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
      >
        <MdAdd aria-hidden="true" className="size-4.5" />
        Add option
      </button>
    </section>
  );
}
