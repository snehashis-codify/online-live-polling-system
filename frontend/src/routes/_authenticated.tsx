import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import { meQueryOptions } from "@/features/auth/hooks/use-me";

/**
 * Pathless layout: every route under `routes/_authenticated/` requires a
 * signed-in user. The URL is not affected (`_authenticated/dashboard` → `/dashboard`).
 */
export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context }) => {
    try {
      // Uses the cache while it is fresh (staleTime), otherwise refetches /me
      const user = await context.queryClient.query(meQueryOptions);
      return { user };
    } catch {
      throw redirect({ to: "/login", replace: true });
    }
  },
  component: () => <Outlet />,
});
