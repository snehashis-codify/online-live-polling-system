import type z from "zod";
import { createPollInputSchema, createPollOutputSchema } from "./createPoll.dto.js";

// PUT replaces the whole poll, so the body and response are the same as create's
export const updatePollInputSchema = createPollInputSchema;
export const updatePollOutputSchema = createPollOutputSchema;

export type UpdatePollInput = z.infer<typeof updatePollInputSchema>;
export type UpdatePollOutput = z.infer<typeof updatePollOutputSchema>;
