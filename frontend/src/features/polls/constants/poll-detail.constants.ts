import type { DurationOption } from "@/features/polls/types/poll-detail.types";

/** The backend accepts at most 7 days */
export const durationOptions: DurationOption[] = [
  { label: "1 Hour", minutes: 60 },
  { label: "24 Hours", minutes: 24 * 60 },
  { label: "3 Days", minutes: 3 * 24 * 60 },
  { label: "7 Days", minutes: 7 * 24 * 60 },
];

export const DEFAULT_DURATION_MINUTES = 24 * 60;
