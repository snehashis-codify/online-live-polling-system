import type { PollStatusBadgeProps } from "@/features/polls/types/dashboard.types";
import { cn } from "@/shared/lib/utils";

/** Pulsing green dot used by "LIVE" badges */
export function LiveDot() {
  return (
    <span className="live-dot">
      <span className="live-dot-ping" />
      <span className="live-dot-core" />
    </span>
  );
}

export function PollStatusBadge({ status, className }: PollStatusBadgeProps) {
  if (status === "active") {
    return (
      <span className={cn("badge-open", className)}>
        <LiveDot />
        LIVE
      </span>
    );
  }

  return (
    <span className={cn(status === "draft" ? "badge-draft" : "badge-closed", className)}>
      {status.toUpperCase()}
    </span>
  );
}
