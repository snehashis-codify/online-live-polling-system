import { PollActions } from "@/features/polls/components/poll-actions";
import { PollCode } from "@/features/polls/components/poll-code";
import { PollMeta } from "@/features/polls/components/poll-meta";
import { PollStatusBadge } from "@/features/polls/components/poll-status-badge";
import { PollTitle } from "@/features/polls/components/poll-title";
import { dashboardCardClass } from "@/features/polls/constants/dashboard-classes";
import type { PollCardProps } from "@/features/polls/types/dashboard.types";
import { cn } from "@/shared/lib/utils";

/** One poll in the grid view. */
export function PollCard({ poll }: PollCardProps) {
  return (
    <article
      className={cn(
        dashboardCardClass,
        "flex flex-col justify-between gap-6 rounded-2xl p-6 transition-colors hover:border-primary",
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <PollStatusBadge status={poll.status} />
          <PollCode code={poll.code} />
        </div>

        <h2 className="text-xl leading-snug font-semibold">
          <PollTitle poll={poll} />
        </h2>

        <PollMeta poll={poll} />
      </div>

      <div className="border-t border-border pt-4">
        <PollActions pollId={poll.id} status={poll.status} layout="card" />
      </div>
    </article>
  );
}
