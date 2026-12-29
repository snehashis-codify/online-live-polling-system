import { MdAddCircleOutline } from "react-icons/md";
import { DashboardTopBar } from "@/features/polls/components/dashboard-top-bar";
import { CreatePollActions } from "@/features/polls/components/create-poll/create-poll-actions";
import { CreatePollHeader } from "@/features/polls/components/create-poll/create-poll-header";
import { PollDetailsCard } from "@/features/polls/components/create-poll/poll-details-card";
import { QuestionCard } from "@/features/polls/components/create-poll/question-card";
import { usePollDraft } from "@/features/polls/hooks/use-poll-draft";
import { mockDraftPoll } from "@/features/polls/mocks/create-poll.mock";

export default function CreatePollPage() {
  const {
    draft,
    setTitle,
    setResponseMode,
    addQuestion,
    changeQuestion,
    changeOption,
    addOption,
    removeOption,
  } = usePollDraft(mockDraftPoll);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopBar />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 md:px-8 md:py-10">
        <CreatePollHeader actions={<CreatePollActions submitLabel="Save & Continue" />} />

        <PollDetailsCard
          title={draft.title}
          onTitleChange={setTitle}
          responseMode={draft.responseMode}
          onResponseModeChange={setResponseMode}
        />

        {draft.questions.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            number={index + 1}
            onChange={(patch) => changeQuestion(question.id, patch)}
            onOptionChange={(optionId, title) => changeOption(question.id, optionId, title)}
            onAddOption={() => addOption(question.id)}
            onRemoveOption={(optionId) => removeOption(question.id, optionId)}
          />
        ))}

        <button
          type="button"
          onClick={addQuestion}
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-card py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary dark:bg-surface"
        >
          <MdAddCircleOutline aria-hidden="true" className="size-5" />
          Add Question
        </button>

        <div className="mt-10 flex justify-end border-t border-border pt-6">
          <CreatePollActions submitLabel="Create Poll" />
        </div>
      </main>
    </div>
  );
}
