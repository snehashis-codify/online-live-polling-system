import { Link } from "@tanstack/react-router";
import { MdArrowBack, MdDeleteOutline, MdOutlineEdit, MdTag } from "react-icons/md";
import { PollStatusBadge } from "@/features/polls/components/poll-status-badge";
import type { PollDetailHeaderProps } from "@/features/polls/types/poll-detail.types";
import { Button } from "@/shared/components/ui/button";

/** Back link, title with status, summary line, and the Edit / Delete buttons */
export function PollDetailHeader({ poll }: PollDetailHeaderProps) {
  const questionCount = poll.questions.length;

  return (
    <section className="border-b border-border pb-6">
      <Link
        to="/dashboard"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <MdArrowBack aria-hidden="true" className="size-4" />
        Back to My Polls
      </Link>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="min-w-0 text-2xl font-semibold tracking-tight wrap-break-word md:text-[32px] md:leading-10">
              {poll.title}
            </h1>
            <PollStatusBadge
              status={poll.status}
              // The default draft grey disappears against the page background
              className={poll.status === "draft" ? "border border-border bg-accent" : undefined}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {poll.code && (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <MdTag aria-hidden="true" className="size-4" />
                  Room code: <strong className="font-semibold text-foreground">{poll.code}</strong>
                </span>
                <span aria-hidden="true">•</span>
              </>
            )}
            <span>
              {questionCount} {questionCount === 1 ? "question" : "questions"}
            </span>
            {poll.lastEditedLabel && (
              <>
                <span aria-hidden="true">•</span>
                <span>{poll.lastEditedLabel}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {poll.status === "draft" && (
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<Link to="/polls/$pollId/edit" params={{ pollId: poll.id }} />}
              className="gap-2 rounded-lg px-4 dark:bg-surface dark:hover:bg-accent"
            >
              <MdOutlineEdit aria-hidden="true" className="size-4.5" />
              Edit Poll
            </Button>
          )}
          {/* Placeholder until the delete endpoint exists */}
          <Button
            type="button"
            variant="destructive"
            size="lg"
            className="gap-2 rounded-lg border-destructive/20 px-4 dark:bg-[#93000a]/40 dark:hover:bg-[#93000a]/60"
          >
            <MdDeleteOutline aria-hidden="true" className="size-4.5" />
            Delete
          </Button>
        </div>
      </div>
    </section>
  );
}
