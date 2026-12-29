import { Link } from "@tanstack/react-router";
import { PollForm } from "@/features/polls/components/create-poll/poll-form";
import { DashboardTopBar } from "@/features/polls/components/dashboard-top-bar";
import { PollsMessage } from "@/features/polls/components/polls-message";
import { useEditablePoll } from "@/features/polls/hooks/use-editable-poll";
import { useUpdatePoll } from "@/features/polls/hooks/use-update-poll";
import { toPollForm } from "@/features/polls/lib/to-poll-form";
import type { EditPollPageProps } from "@/features/polls/types/create-poll.types";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function EditPollPage({ pollId }: EditPollPageProps) {
  const { poll, isLoading, refetch } = useEditablePoll(pollId);
  const { updatePollMutateFunc } = useUpdatePoll(pollId);

  if (poll?.status === "draft") {
    return (
      <PollForm
        heading="Edit Poll"
        description="Update your draft. You can't edit a poll once it's live."
        submitLabel="Save Changes"
        submittingLabel="Saving..."
        defaultValues={toPollForm(poll)}
        onSubmit={updatePollMutateFunc}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopBar />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 md:px-8 md:py-10">
        {isLoading ? (
          <>
            <Skeleton className="h-20 rounded-xl" />
            <Skeleton className="h-56 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
          </>
        ) : (
          <PollsMessage>
            <p>
              {poll
                ? "Only draft polls can be edited."
                : "Couldn't load this poll. It may not exist, or you may not have access to it."}
            </p>
            <div className="flex items-center gap-2">
              {!poll && (
                <Button type="button" variant="outline" onClick={() => refetch()}>
                  Try again
                </Button>
              )}
              <Button variant="outline" nativeButton={false} render={<Link to="/dashboard" />}>
                Back to My Polls
              </Button>
            </div>
          </PollsMessage>
        )}
      </main>
    </div>
  );
}
