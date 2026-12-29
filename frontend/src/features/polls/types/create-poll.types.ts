import type { ReactNode } from "react";

/** Mirrors the backend `question_type` enum: "radio" = single choice, "checkbox" = multiple choice */
export type QuestionType = "radio" | "checkbox";

/** Mirrors the backend `response_mode` enum: "anonymous" = anyone can answer */
export type ResponseMode = "anonymous" | "authenticated";

/** Body of POST /poll/create */
export type CreatePollInput = {
  title: string;
  responseMode: ResponseMode;
  questions: {
    questionTitle: string;
    questionType: QuestionType;
    isMandatory: boolean;
    options: { title: string; value: string }[];
  }[];
};

/** `data` of POST /poll/create */
export type CreatePollResponse = {
  pollId: string;
  sharedLink: string;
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

export type QuestionCardProps = {
  /** Position in the form's `questions` array (0-based) */
  index: number;
};

export type OptionRowProps = {
  questionIndex: number;
  /** Position in the question's `options` array (0-based) */
  index: number;
  type: QuestionType;
  onRemove: () => void;
  /** The last option can't be removed */
  canRemove: boolean;
};
