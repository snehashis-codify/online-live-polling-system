import type { CreatePollForm, QuestionForm } from "@/features/polls/schemas/create-poll.schema";

/** A blank question with two empty options */
export const newQuestion = (): QuestionForm => ({
  questionTitle: "",
  questionType: "radio",
  isMandatory: true,
  options: [{ title: "" }, { title: "" }],
});

export const createPollDefaults = (): CreatePollForm => ({
  title: "",
  responseMode: "anonymous",
  questions: [newQuestion()],
});
