import { createFileRoute } from "@tanstack/react-router";
import PollDetailPage from "@/features/polls/components/poll-detail/poll-detail-page";

// Not /polls/$pollId: that path belongs to the share links (/polls/<linkToken>)
export const Route = createFileRoute("/_authenticated/polls/$pollId/details/")({
  component: PollDetailRoute,
});

function PollDetailRoute() {
  const { pollId } = Route.useParams();

  return <PollDetailPage pollId={pollId} />;
}
