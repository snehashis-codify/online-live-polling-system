import type { PollStatusBadgeProps } from "@/features/polls/types/dashboard.types";

/** Pulsing green dot used by "LIVE" badges */
export function LiveDot() {
  return (
    <span className="live-dot">
      <span className="live-dot-ping" />
      <span className="live-dot-core" />
    </span>
  );
}

export function PollStatusBadge({ status }: PollStatusBadgeProps) {
  if (status === "active") {
    return (
      <span className="badge-open">
        <LiveDot />
        LIVE
      </span>
    );
  }

  return <span className={status === "draft" ? "badge-draft" : "badge-closed"}>{status.toUpperCase()}</span>;
}
