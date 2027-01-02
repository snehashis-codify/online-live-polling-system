import { PollActions } from "@/features/polls/components/poll-actions";
import { PollCode } from "@/features/polls/components/poll-code";
import { PollMeta } from "@/features/polls/components/poll-meta";
import { PollStatusBadge } from "@/features/polls/components/poll-status-badge";
import { PollTitle } from "@/features/polls/components/poll-title";
import type { PollListRowProps } from "@/features/polls/types/dashboard.types";

/** One poll in the list view: badges | title + meta | actions. */
export function PollListRow({ poll }: PollListRowProps) {
  return (
    <li className="flex flex-col gap-3 px-6 py-4 transition-colors hover:bg-accent/40 sm:flex-row sm:items-center sm:gap-4">
      {/* Fixed width so titles line up whatever the status */}
      <div className="flex shrink-0 items-center gap-2 sm:w-36">
        <PollStatusBadge status={poll.status} />
        <PollCode code={poll.code} className="rounded-md px-2 text-[11px]" />
      </div>

      <div className="min-w-0 flex-1">
        <h2 className="truncate text-base font-semibold">
          <PollTitle poll={poll} />
        </h2>
        <PollMeta poll={poll} className="mt-0.5 gap-3 text-xs [&_svg]:size-3.5" />
      </div>

      <PollActions pollId={poll.id} status={poll.status} layout="row" />
    </li>
  );
}
