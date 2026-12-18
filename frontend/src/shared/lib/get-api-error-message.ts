import axios from "axios";
import type { ApiErrorBody } from "@/shared/types/api.types";

/** Turns anything thrown by an api call into one message the user can read. */
export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    // Request never got a response: server down, CORS, offline
    if (!error.response) {
      return "Unable to reach the server. Check your connection and try again.";
    }
    const body = error.response.data;
    if (body?.errors?.length) return body.errors.join("\n");
    if (body?.message) return body.message;
    return fallback;
  }
  if (error instanceof Error) return error.message;
  return fallback;
}
