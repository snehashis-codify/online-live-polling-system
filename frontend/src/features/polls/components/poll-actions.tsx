import { Link } from "@tanstack/react-router";
import { outlineButtonClass } from "@/features/polls/constants/dashboard-classes";
import { pollCardActions } from "@/features/polls/constants/dashboard.constants";
import type { PollActionsProps } from "@/features/polls/types/dashboard.types";
import { cn } from "@/shared/lib/utils";

/** The buttons for a poll, which depend on its status. */
export function PollActions({ pollId, status, layout }: PollActionsProps) {
  const isCard = layout === "card";

  return (
    <div className={cn("flex items-center gap-2", !isCard && "shrink-0")}>
      {pollCardActions[status].map(({ label, icon: Icon, primary, to }, index) => {
        const className = cn(
          "flex items-center justify-center",
          primary
            ? "rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            : outlineButtonClass,
          // After the variant classes so text-xs wins the merge
          isCard ? "gap-1.5 px-3 py-2" : "gap-1 px-3 py-1.5 text-xs",
          // In a card the first button takes the spare width
          isCard && index === 0 && "flex-1",
        );
        const content = (
          <>
            {Icon && <Icon className={isCard ? "size-4" : "size-3.5"} />}
            {label}
          </>
        );

        return to ? (
          <Link key={label} to={to} params={{ pollId }} className={className}>
            {content}
          </Link>
        ) : (
          // Placeholder until these actions exist
          <button key={label} type="button" className={className}>
            {content}
          </button>
        );
      })}
    </div>
  );
}
