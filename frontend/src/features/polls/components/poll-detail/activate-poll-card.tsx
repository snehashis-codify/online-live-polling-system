import { useState } from "react";
import { MdOutlinePlayArrow, MdOutlineRocketLaunch } from "react-icons/md";
import { createPollCardClass } from "@/features/polls/constants/create-poll.constants";
import {
  DEFAULT_DURATION_MINUTES,
  durationOptions,
} from "@/features/polls/constants/poll-detail.constants";
import { useActivatePoll } from "@/features/polls/hooks/use-activate-poll";
import type { ActivatePollCardProps } from "@/features/polls/types/poll-detail.types";
import { Button } from "@/shared/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/ui/toggle-group";
import { cn } from "@/shared/lib/utils";

/** Pick how long the poll stays open, then activate it */
export function ActivatePollCard({ pollId, code }: ActivatePollCardProps) {
  const { activatePoll, isActivating } = useActivatePoll(pollId);
  const [minutes, setMinutes] = useState(DEFAULT_DURATION_MINUTES);
  const selected = durationOptions.find((option) => option.minutes === minutes);

  return (
    <section
      aria-labelledby="activate-poll-heading"
      className={cn(createPollCardClass, "space-y-6")}
    >
      <div className="space-y-1">
        <p className="flex items-center gap-2 text-sm font-medium text-primary">
          <MdOutlineRocketLaunch aria-hidden="true" className="size-5" />
          Ready to launch
        </p>
        <h2 id="activate-poll-heading" className="text-xl font-semibold">
          Activate Poll
        </h2>
        <p className="text-sm text-muted-foreground">
          Open this poll for live audience responses. You can close it manually at any time.
        </p>
      </div>

      <div className="space-y-3">
        <p id="duration-label" className="text-sm font-medium">
          Active Duration (max 7 days)
        </p>
        <ToggleGroup
          aria-labelledby="duration-label"
          value={[String(minutes)]}
          disabled={isActivating}
          // Clicking the selected duration gives an empty array; ignore it so one stays selected
          onValueChange={([value]) => value && setMinutes(Number(value))}
          className="grid w-full grid-cols-2"
        >
          {durationOptions.map((option) => (
            <ToggleGroupItem
              key={option.minutes}
              value={String(option.minutes)}
              className={cn(
                "h-auto rounded-lg border border-border bg-background px-3 py-2.5 text-muted-foreground",
                "hover:border-primary hover:bg-background hover:text-foreground",
                "aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:font-semibold aria-pressed:text-primary",
                "aria-pressed:ring-1 aria-pressed:ring-primary dark:aria-pressed:text-ring",
              )}
            >
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <dl className="space-y-1.5 rounded-lg border border-border bg-background p-3.5 text-sm">
        {code && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Room Code</dt>
            <dd className="font-semibold">{code}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Selected Duration</dt>
          <dd className="font-semibold">{selected?.label}</dd>
        </div>
      </dl>

      <Button
        type="button"
        onClick={() => activatePoll(minutes)}
        disabled={isActivating}
        className="h-auto w-full gap-2 rounded-lg px-5 py-3 text-base font-semibold"
      >
        <MdOutlinePlayArrow aria-hidden="true" className="size-5" />
        {isActivating ? "Activating..." : "Activate Poll"}
      </Button>
    </section>
  );
}
