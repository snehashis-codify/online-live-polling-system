import { formatDistanceToNowStrict, isPast } from "date-fns";
import type { DashboardPoll, PollListItem } from "@/features/polls/types/dashboard.types";

/** "Ends in 2 hours" / "Ended 3 days ago" / "No expiry" */
const getTimeLabel = (expTime: string | null) => {
  if (!expTime) return "No expiry";
  const date = new Date(expTime);
  const distance = formatDistanceToNowStrict(date);
  return isPast(date) ? `Ended ${distance} ago` : `Ends in ${distance}`;
};

export const toDashboardPoll = (poll: PollListItem): DashboardPoll => ({
  id: poll.id,
  title: poll.title,
  status: poll.status,
  timeLabel: getTimeLabel(poll.expTime),
  responses: poll.responseCount,
});
