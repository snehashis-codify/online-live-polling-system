import type { AccessChoice, QuestionTypeOption } from "@/features/polls/types/create-poll.types";

/** Same rule as the backend's createPoll validation */
export const MIN_OPTIONS = 2;

export const accessChoices: AccessChoice[] = [
  {
    value: "anonymous",
    label: "Anyone can answer",
    description: "Open to anyone with the room code or link",
  },
  {
    value: "authenticated",
    label: "Only logged-in users",
    description: "Requires LivePoll account authentication",
  },
];

export const questionTypes: QuestionTypeOption[] = [
  { value: "radio", label: "Single Choice" },
  { value: "checkbox", label: "Multiple Choice" },
];

/** Text inputs on the create poll page (title, question, options) */
export const createPollInputClass =
  "h-auto rounded-lg border-input bg-card text-foreground dark:bg-muted";

/** Section card surface (poll details, each question) */
export const createPollCardClass = "rounded-xl border border-border bg-card p-6 dark:bg-surface";

/** Filled button (Save & Continue, Create Poll) */
export const primaryButtonClass =
  "rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90";
