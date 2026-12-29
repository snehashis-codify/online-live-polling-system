import type { ReactNode } from "react";

/** Mirrors the backend `question_type` enum: "radio" = single choice, "checkbox" = multiple choice */
export type QuestionType = "radio" | "checkbox";

/** Mirrors the backend `response_mode` enum: "anonymous" = anyone can answer */
export type ResponseMode = "anonymous" | "authenticated";

export type DraftOption = {
  /** Client-only key for React lists; not sent to the API */
  id: string;
  title: string;
};

export type DraftQuestion = {
  /** Client-only key for React lists; not sent to the API */
  id: string;
  title: string;
  type: QuestionType;
  /** Not in the createPoll API yet */
  required: boolean;
  options: DraftOption[];
};

/** The poll being edited, shaped after the createPoll request body */
export type DraftPoll = {
  title: string;
  responseMode: ResponseMode;
  questions: DraftQuestion[];
};

export type AccessChoice = {
  value: ResponseMode;
  label: string;
  description: string;
};

export type QuestionTypeOption = {
  value: QuestionType;
  label: string;
};

export type CreatePollHeaderProps = {
  actions: ReactNode;
};

export type CreatePollActionsProps = {
  /** Label of the filled button: "Save & Continue" at the top, "Create Poll" at the bottom */
  submitLabel: string;
};

export type PollDetailsCardProps = {
  title: string;
  onTitleChange: (title: string) => void;
  responseMode: ResponseMode;
  onResponseModeChange: (mode: ResponseMode) => void;
};

export type QuestionCardProps = {
  question: DraftQuestion;
  /** 1-based, for the "Question 1" heading */
  number: number;
  onChange: (patch: Partial<Omit<DraftQuestion, "id" | "options">>) => void;
  onOptionChange: (optionId: string, title: string) => void;
  onAddOption: () => void;
  onRemoveOption: (optionId: string) => void;
};

export type OptionRowProps = {
  option: DraftOption;
  type: QuestionType;
  /** 1-based, for the input's accessible name */
  number: number;
  onChange: (title: string) => void;
  onRemove: () => void;
  /** The last option can't be removed */
  canRemove: boolean;
  /** Focus the input when it mounts (a freshly added option) */
  autoFocus?: boolean;
};
