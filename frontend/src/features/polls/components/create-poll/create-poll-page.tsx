import { PollForm } from "@/features/polls/components/create-poll/poll-form";
import { useCreatePoll } from "@/features/polls/hooks/use-create-poll";
import { createPollDefaults } from "@/features/polls/lib/create-poll-defaults";

export default function CreatePollPage() {
  const { createPollMutateFunc } = useCreatePoll();

  return (
    <PollForm
      heading="Create New Poll"
      description="Configure your poll settings and add questions for your live audience."
      submitLabel="Create Poll"
      submittingLabel="Creating..."
      defaultValues={createPollDefaults()}
      onSubmit={createPollMutateFunc}
    />
  );
}
