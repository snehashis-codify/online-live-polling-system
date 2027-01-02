import type { PollDetail } from "@/features/polls/types/create-poll.types";

/** The poll as the detail page shows it. `code` and `lastEditedLabel` aren't returned by the API yet. */
export type PollDetailView = Pick<PollDetail, "title" | "status" | "sharedLink" | "questions"> & {
  /** Room code, e.g. "#774-12" */
  code: string;
  /** Human label, e.g. "Last edited 14 mins ago" */
  lastEditedLabel: string;
};

export type DurationOption = {
  label: string;
  /** Sent as `durationMinutes` to PATCH /poll/activate/:pollId */
  minutes: number;
};

export type PollDetailPageProps = {
  pollId: string;
};

export type PollDetailHeaderProps = {
  pollId: string;
  poll: PollDetailView;
};

export type ShareLinkCardProps = {
  link: string;
};

export type QuestionPreviewCardProps = {
  number: number;
  question: PollDetail["questions"][number];
};

export type ActivatePollCardProps = {
  code: string;
};
