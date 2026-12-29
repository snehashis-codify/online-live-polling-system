import { Link } from "@tanstack/react-router";
import { MdArrowBack } from "react-icons/md";
import type { CreatePollHeaderProps } from "@/features/polls/types/create-poll.types";

/** Back link, page title and the top action buttons */
export function CreatePollHeader({ actions }: CreatePollHeaderProps) {
  return (
    <section>
      <Link
        to="/dashboard"
        className="mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <MdArrowBack aria-hidden="true" className="size-4" />
        Back to My Polls
      </Link>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-[32px] md:leading-10">
            Create New Poll
          </h1>
          <p className="mt-1 text-muted-foreground">
            Configure your poll settings and add questions for your live audience.
          </p>
        </div>
        {actions}
      </div>
    </section>
  );
}
