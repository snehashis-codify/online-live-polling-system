import type { ReactNode } from "react";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import type { PollStatus } from "@/features/polls/types/dashboard.types";

/** Mirrors the backend `question_type` enum: "radio" = single choice, "checkbox" = multiple choice */
export type QuestionType = "radio" | "checkbox";

/** Mirrors the backend `response_mode` enum: "anonymous" = anyone can answer */
export type ResponseMode = "anonymous" | "authenticated";

/** Body of POST /poll/create and PUT /poll/update/:pollId */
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

/** `data` of POST /poll/create and PUT /poll/update/:pollId */
export type CreatePollResponse = {
  pollId: string;
  sharedLink: string;
};

/** `data` of GET /poll/get/:pollId */
export type PollDetail = {
  id: string;
  title: string;
  status: PollStatus;
  responseMode: ResponseMode;
  /** ISO timestamp, or null while the poll is a draft */
  expTime: string | null;
  isOpen: boolean;
  sharedLink: string;
  questions: {
    id: string;
    questionTitle: string;
    questionType: QuestionType;
    isMandatory: boolean;
    options: { id: string; title: string; value: string }[];
  }[];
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

export type CreatePollActionsProps = {
  submitLabel: string;
  /** Shown while the request is in flight, e.g. "Saving..." */
  submittingLabel: string;
};

export type PollFormProps = CreatePollActionsProps & {
  heading: string;
  description: string;
  defaultValues: CreatePollForm;
  onSubmit: (formData: CreatePollForm) => Promise<unknown>;
};

export type EditPollPageProps = {
  pollId: string;
};

export type CreatePollHeaderProps = {
  heading: string;
  description: string;
  actions: ReactNode;
};

export type QuestionCardProps = {
  /** Position in the form's `questions` array (0-based) */
  index: number;
  onRemove: () => void;
  /** The last question can't be removed */
  canRemove: boolean;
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
