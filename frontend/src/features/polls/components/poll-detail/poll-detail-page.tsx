import { DashboardTopBar } from "@/features/polls/components/dashboard-top-bar";
import { ActivatePollCard } from "@/features/polls/components/poll-detail/activate-poll-card";
import { PollDetailHeader } from "@/features/polls/components/poll-detail/poll-detail-header";
import { QuestionPreviewCard } from "@/features/polls/components/poll-detail/question-preview-card";
import { ShareLinkCard } from "@/features/polls/components/poll-detail/share-link-card";
import { mockPollDetail } from "@/features/polls/mocks/poll-detail.mock";
import type { PollDetailPageProps } from "@/features/polls/types/poll-detail.types";

export default function PollDetailPage({ pollId }: PollDetailPageProps) {
  // Mock data for now: every poll id shows the same poll
  const poll = mockPollDetail;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopBar />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 md:px-8 md:py-10">
        <PollDetailHeader pollId={pollId} poll={poll} />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-8">
            <ShareLinkCard link={poll.sharedLink} />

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

          {/* top-24 clears the sticky top bar */}
          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <ActivatePollCard code={poll.code} />
          </aside>
        </div>
      </main>
    </div>
  );
}
