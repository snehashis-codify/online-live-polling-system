import { MdCheckBoxOutlineBlank, MdRadioButtonUnchecked } from "react-icons/md";
import {
  createPollCardClass,
  questionTypes,
} from "@/features/polls/constants/create-poll.constants";
import type { QuestionPreviewCardProps } from "@/features/polls/types/poll-detail.types";
import { Badge } from "@/shared/components/ui/badge";

/** One question as respondents will see it. Display only: the options can't be picked. */
export function QuestionPreviewCard({ number, question }: QuestionPreviewCardProps) {
  const typeLabel = questionTypes.find((type) => type.value === question.questionType)?.label;
  const TypeIcon =
    question.questionType === "radio" ? MdRadioButtonUnchecked : MdCheckBoxOutlineBlank;

  return (
    <article className={createPollCardClass}>
      <Badge className="h-auto bg-glow px-2.5 text-muted-foreground dark:bg-glow/40 dark:text-ring">
        Question {number} • {typeLabel}
      </Badge>
      <h3 className="mt-2 font-semibold wrap-break-word">{question.questionTitle}</h3>

      <ul aria-label="Answer options" className="mt-4 space-y-3">
        {question.options.map((option) => (
          <li
            key={option.id}
            className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-4 py-3"
          >
            <TypeIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground dark:text-muted-foreground/70" />
            <span className="min-w-0 wrap-break-word">{option.title}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
