import { MdBarChart } from "react-icons/md";
import type { PollMetaProps } from "@/features/polls/types/dashboard.types";
import { cn } from "@/shared/lib/utils";

/** "1,842 responses • Started 12m ago" (the count is hidden until the API returns it) */
export function PollMeta({ poll, className }: PollMetaProps) {
  return (
    <div className={cn("flex items-center gap-4 text-sm text-muted-foreground", className)}>
      {poll.responses !== undefined && (
        <>
          <span className="inline-flex items-center gap-1">
            <MdBarChart className="size-4" />
            {poll.responses.toLocaleString("en-US")} responses
          </span>
          <span aria-hidden="true">•</span>
        </>
      )}
      <span>{poll.timeLabel}</span>
    </div>
  );
}
