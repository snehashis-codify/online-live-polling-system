import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import type { CreatePollInput } from "@/features/polls/types/create-poll.types";

/** The API requires a `value` per option; the form has no field for it, so reuse the title */
export const toCreatePollInput = (form: CreatePollForm): CreatePollInput => ({
  ...form,
  questions: form.questions.map((question) => ({
    ...question,
    options: question.options.map(({ title }) => ({ title, value: title })),
  })),
});
