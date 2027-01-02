import type { PollDetail } from "@/features/polls/types/create-poll.types";

/**
 * The poll as the detail page shows it. The optional fields aren't returned by
 * the API yet; the UI hides them when missing.
 */
export type PollDetailView = PollDetail & {
  /** Room code, e.g. "#774-12" */
  code?: string;
  /** Human label, e.g. "Last edited 14 mins ago" */
  lastEditedLabel?: string;
};

/** Body of PATCH /poll/activate/:pollId */
export type ActivatePollInput = {
  durationMinutes: number;
};

export type DurationOption = {
  label: string;
  /** Sent as `durationMinutes` to PATCH /poll/activate/:pollId */
  minutes: number;
};

export type PollDetailPageProps = {
  pollId: string;
};

export type PollDetailContentProps = {
  poll: PollDetailView;
};

export type PollDetailHeaderProps = {
  poll: PollDetailView;
};

export type ShareLinkCardProps = {
  link: string;
  /** Drafts show a reminder that the link only works once the poll is activated */
  isDraft: boolean;
};

export type QuestionPreviewCardProps = {
  number: number;
  question: PollDetail["questions"][number];
};

export type ActivatePollCardProps = {
  pollId: string;
  code?: string;
};
