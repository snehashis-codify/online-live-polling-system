import z from "zod";
import { MIN_OPTIONS } from "@/features/polls/constants/create-poll.constants";

// Field names mirror the backend's createPollInputSchema

const optionSchema = z.object({
  title: z.string().trim().min(1, "Option cannot be empty"),
});

const questionSchema = z.object({
  questionTitle: z.string().trim().min(1, "Question cannot be empty"),
  questionType: z.enum(["radio", "checkbox"]),
  isMandatory: z.boolean(),
  options: z
    .array(optionSchema)
    .min(MIN_OPTIONS, `Please add at least ${MIN_OPTIONS} answer options`),
});

export const createPollFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Poll title cannot be empty")
    // polls.title is varchar(45)
    .max(45, "Poll title must be at most 45 characters"),
  responseMode: z.enum(["anonymous", "authenticated"]),
  questions: z.array(questionSchema).min(1, "Poll must have at least one question"),
});

export type CreatePollForm = z.infer<typeof createPollFormSchema>;
export type QuestionForm = CreatePollForm["questions"][number];
