import { createFileRoute } from "@tanstack/react-router";
import { useMe } from "@/features/auth/hooks/use-me";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useMe();

  return <div>Welcome, {user.name}</div>;
}
