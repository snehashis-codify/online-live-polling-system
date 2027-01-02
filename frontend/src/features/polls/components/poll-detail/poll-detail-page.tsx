import { Link } from "@tanstack/react-router";
import { DashboardTopBar } from "@/features/polls/components/dashboard-top-bar";
import { ActivatePollCard } from "@/features/polls/components/poll-detail/activate-poll-card";
import { PollDetailHeader } from "@/features/polls/components/poll-detail/poll-detail-header";
import { QuestionPreviewCard } from "@/features/polls/components/poll-detail/question-preview-card";
import { ShareLinkCard } from "@/features/polls/components/poll-detail/share-link-card";
import { PollsMessage } from "@/features/polls/components/polls-message";
import { usePollDetail } from "@/features/polls/hooks/use-poll-detail";
import type {
  PollDetailContentProps,
  PollDetailPageProps,
} from "@/features/polls/types/poll-detail.types";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { cn } from "@/shared/lib/utils";

export default function PollDetailPage({ pollId }: PollDetailPageProps) {
  const { poll, isLoading, refetch } = usePollDetail(pollId);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopBar />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 md:px-8 md:py-10">
        {poll ? (
          <PollDetailContent poll={poll} />
        ) : isLoading ? (
          <>
            <Skeleton className="h-28 rounded-xl" />
            <Skeleton className="h-40 rounded-xl" />
            <Skeleton className="h-72 rounded-xl" />
          </>
        ) : (
          <PollsMessage>
            <p>Couldn&apos;t load this poll. It may not exist, or you may not have access to it.</p>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" onClick={() => refetch()}>
                Try again
              </Button>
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

function PollDetailContent({ poll }: PollDetailContentProps) {
  const isDraft = poll.status === "draft";

  return (
    <>
      <PollDetailHeader poll={poll} />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className={cn("min-w-0 space-y-6", isDraft ? "lg:col-span-8" : "lg:col-span-12")}>
          <ShareLinkCard link={poll.sharedLink} isDraft={isDraft} />

          <section aria-labelledby="question-preview-heading" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="question-preview-heading" className="text-xl font-semibold">
                Question Preview
              </h2>
              <span className="text-xs font-medium text-muted-foreground dark:text-muted-foreground/70">
                Respondent view
              </span>
            </div>
            {poll.questions.map((question, index) => (
              <QuestionPreviewCard key={question.id} number={index + 1} question={question} />
            ))}
          </section>
        </div>

        {/* Only drafts can be activated. top-24 clears the sticky top bar */}
        {isDraft && (
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <ActivatePollCard pollId={poll.id} code={poll.code} />
          </aside>
        )}
      </div>
    </>
  );
}
