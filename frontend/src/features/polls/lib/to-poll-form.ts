import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import type { PollDetail } from "@/features/polls/types/create-poll.types";

/** Fills the poll form from GET /poll/get/:pollId, dropping ids and fields the form doesn't edit */
export const toPollForm = (poll: PollDetail): CreatePollForm => ({
  title: poll.title,
  responseMode: poll.responseMode,
  questions: poll.questions.map(({ questionTitle, questionType, isMandatory, options }) => ({
    questionTitle,
    questionType,
    isMandatory,
    options: options.map(({ title }) => ({ title })),
  })),
});
