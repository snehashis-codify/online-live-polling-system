import type { PollCodeProps } from "@/features/polls/types/dashboard.types";
import { cn } from "@/shared/lib/utils";

/** Room code chip, e.g. "#402-88". Renders nothing until the API returns codes. */
export function PollCode({ code, className }: PollCodeProps) {
  if (!code) return null;

  return (
    <span
      className={cn(
        "rounded-lg bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      {code}
    </span>
  );
}
