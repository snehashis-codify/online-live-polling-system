import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import { meQueryOptions } from "@/features/auth/hooks/use-me";

/**
 * Pathless layout: routes under `routes/_guest/` are only for signed-out users.
 * A signed-in user is sent to the dashboard. The mirror of `_authenticated`.
 */
export const Route = createFileRoute("/_guest")({
  beforeLoad: async ({ context }) => {
    // Resolve to a boolean first: a redirect thrown inside a try/catch around
    // the query would be swallowed by the catch
    const isSignedIn = await context.queryClient.query(meQueryOptions).then(
      () => true,
      () => false,
    );
    if (isSignedIn) {
      throw redirect({ to: "/dashboard", replace: true });
    }
  },
  component: () => <Outlet />,
});
