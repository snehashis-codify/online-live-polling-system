import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { MdAddCircleOutline } from "react-icons/md";
import { DashboardTopBar } from "@/features/polls/components/dashboard-top-bar";
import { CreatePollActions } from "@/features/polls/components/create-poll/create-poll-actions";
import { CreatePollHeader } from "@/features/polls/components/create-poll/create-poll-header";
import { PollDetailsCard } from "@/features/polls/components/create-poll/poll-details-card";
import { QuestionCard } from "@/features/polls/components/create-poll/question-card";
import { useCreatePoll } from "@/features/polls/hooks/use-create-poll";
import { createPollDefaults, newQuestion } from "@/features/polls/lib/create-poll-defaults";
import { createPollFormSchema, type CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import { Button } from "@/shared/components/ui/button";

export default function CreatePollPage() {
  const form = useForm<CreatePollForm>({
    resolver: zodResolver(createPollFormSchema),
    // Submit-only on purpose: the other modes validate the whole list when a question or
    // option is added, so blank new fields show errors. Typing is handled by useRegisterField.
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: createPollDefaults(),
  });
  const questions = useFieldArray({ control: form.control, name: "questions" });

  const addQuestion = () =>
    questions.append(newQuestion(), {
      focusName: `questions.${questions.fields.length}.questionTitle`,
    });

  const { createPollMutateFunc } = useCreatePoll();

  const onSubmit = async (formData: CreatePollForm) => {
    try {
      await createPollMutateFunc(formData);
    } catch {
      // Already reported: useCreatePoll's onError shows the toast
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopBar />

      <main className="mx-auto max-w-4xl px-4 py-6 md:px-8 md:py-10">
        <FormProvider {...form}>
          <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <CreatePollHeader actions={<CreatePollActions />} />

            <PollDetailsCard />

            {questions.fields.map((question, index) => (
              <QuestionCard key={question.id} index={index} />
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={addQuestion}
              className="h-auto w-full gap-2 rounded-xl border-2 border-dashed bg-card py-3.5 text-muted-foreground shadow-none hover:border-primary hover:bg-primary/10 hover:text-primary dark:border-border dark:bg-surface dark:hover:border-primary dark:hover:bg-primary/10"
            >
              <MdAddCircleOutline aria-hidden="true" className="size-5" />
              Add Question
            </Button>

            <div className="mt-10 flex justify-end border-t border-border pt-6">
              <CreatePollActions />
            </div>
          </form>
        </FormProvider>
      </main>
    </div>
  );
}
