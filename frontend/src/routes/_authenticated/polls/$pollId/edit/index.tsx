import { createFileRoute } from "@tanstack/react-router";
import EditPollPage from "@/features/polls/components/edit-poll/edit-poll-page";

export const Route = createFileRoute("/_authenticated/polls/$pollId/edit/")({
  component: EditPollRoute,
});

function EditPollRoute() {
  const { pollId } = Route.useParams();

  // key: a different poll starts with a fresh form
  return <EditPollPage key={pollId} pollId={pollId} />;
}
