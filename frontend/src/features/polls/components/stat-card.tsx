import { LiveDot } from "@/features/polls/components/poll-status-badge";
import { dashboardCardClass } from "@/features/polls/constants/dashboard-classes";
import type { StatCardProps } from "@/features/polls/types/dashboard.types";
import { cn } from "@/shared/lib/utils";

export function StatCard({ stat }: StatCardProps) {
  const { label, value, icon: Icon, hint, hintAccent, live } = stat;

  return (
    <div className={cn(dashboardCardClass, "flex flex-col justify-between gap-2 p-6")}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        {live ? (
          <span className="badge-open">
            <LiveDot />
            Live Now
          </span>
        ) : (
          Icon && <Icon className="size-5 text-primary" />
        )}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight md:text-[32px] md:leading-10 md:font-semibold">
          {value}
        </span>
        {hint && (
          <span
            className={cn(
              "text-xs font-medium",
              hintAccent ? "text-primary" : "text-muted-foreground",
            )}
          >
            {hint}
          </span>
        )}
      </div>
    </div>
  );
}
