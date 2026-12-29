import { createFileRoute } from "@tanstack/react-router";
import PollsDashboardPage from "@/features/polls/components/polls-dashboard-page";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  component: PollsDashboardPage,
});
