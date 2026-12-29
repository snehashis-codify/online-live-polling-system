import { useState } from "react";
import type {
  DraftOption,
  DraftPoll,
  DraftQuestion,
  ResponseMode,
} from "@/features/polls/types/create-poll.types";

const newOption = (): DraftOption => ({ id: crypto.randomUUID(), title: "" });

const newQuestion = (): DraftQuestion => ({
  id: crypto.randomUUID(),
  title: "",
  type: "radio",
  required: true,
  options: [newOption(), newOption()],
});

/** Local state of the poll being created; nothing is saved yet */
export const usePollDraft = (initial: DraftPoll) => {
  const [draft, setDraft] = useState(initial);

  const updateQuestion = (
    questionId: string,
    update: (question: DraftQuestion) => DraftQuestion,
  ) =>
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions.map((question) =>
        question.id === questionId ? update(question) : question,
      ),
    }));

  return {
    draft,
    setTitle: (title: string) => setDraft((prev) => ({ ...prev, title })),
    setResponseMode: (responseMode: ResponseMode) =>
      setDraft((prev) => ({ ...prev, responseMode })),
    addQuestion: () =>
      setDraft((prev) => ({ ...prev, questions: [...prev.questions, newQuestion()] })),
    changeQuestion: (
      questionId: string,
      patch: Partial<Omit<DraftQuestion, "id" | "options">>,
    ) => updateQuestion(questionId, (question) => ({ ...question, ...patch })),
    changeOption: (questionId: string, optionId: string, title: string) =>
      updateQuestion(questionId, (question) => ({
        ...question,
        options: question.options.map((option) =>
          option.id === optionId ? { ...option, title } : option,
        ),
      })),
    addOption: (questionId: string) =>
      updateQuestion(questionId, (question) => ({
        ...question,
        options: [...question.options, newOption()],
      })),
    removeOption: (questionId: string, optionId: string) =>
      updateQuestion(questionId, (question) => ({
        ...question,
        options: question.options.filter((option) => option.id !== optionId),
      })),
  };
};
