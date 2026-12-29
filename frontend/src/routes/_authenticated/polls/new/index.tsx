import { createFileRoute } from "@tanstack/react-router";
import CreatePollPage from "@/features/polls/components/create-poll/create-poll-page";

export const Route = createFileRoute("/_authenticated/polls/new/")({
  component: CreatePollPage,
});
