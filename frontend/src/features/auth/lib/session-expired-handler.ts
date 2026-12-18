import type { AnyRouter } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { setOnSessionExpired } from "@/shared/lib/api-client";
import { meQueryOptions } from "@/features/auth/hooks/use-me";

/**
 * Runs when a 401 couldn't be fixed by /auth/refresh (no refresh token, or it
 * expired / was rotated). What to do depends on where the user is:
 *
 * - On a protected page (under `routes/_authenticated/`): the session is gone,
 *   so drop all cached private data and send them to /login.
 * - On a public page (home, vote link, ...): this is just an anonymous visitor,
 *   or a user whose session lapsed on a page that doesn't need one. Forget the
 *   cached user so the UI shows them as signed out, and leave them where they are.
 *
 * During the initial page load nothing has matched yet, so this only clears
 * the cache; the `_authenticated` guard's own catch does the redirect there.
 */
export const registerSessionExpiredHandler = (
  router: AnyRouter,
  queryClient: QueryClient,
) => {
  setOnSessionExpired(() => {
    const onProtectedPage = router.state.matches.some(
      (match) => match.routeId === "/_authenticated",
    );

    if (!onProtectedPage) {
      queryClient.removeQueries({ queryKey: meQueryOptions.queryKey });
      return;
    }

    queryClient.clear();
    toast.error("Your session has expired. Please log in again.", {
      id: "session-expired", // several failing requests → one toast
    });
    void router.navigate({ to: "/login", replace: true });
  });
};
