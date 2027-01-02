import { Link } from "@tanstack/react-router";
import type { PollTitleProps } from "@/features/polls/types/dashboard.types";

/** Poll title. Only drafts link to the detail page, which is where a poll gets activated. */
export function PollTitle({ poll }: PollTitleProps) {
  if (poll.status !== "draft") return poll.title;

  return (
    <Link
      to="/polls/$pollId/details"
      params={{ pollId: poll.id }}
      className="transition-colors hover:text-primary"
    >
      {poll.title}
    </Link>
  );
}
