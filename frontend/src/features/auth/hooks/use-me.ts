import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";

/**
 * The signed-in user (GET /auth/me). Exported on its own so non-component code,
 * like the `_authenticated` route guard, can fetch into the same cache entry.
 */
export const meQueryOptions = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: async () => {
    const response = await authService.me();
    return response.data;
  },
  staleTime: 5 * 60 * 1000,
  // A 401 means "not signed in", not a flaky network: don't retry it
  retry: false,
});

/**
 * The signed-in user, for components under `routes/_authenticated/`. The guard
 * has already loaded it, so this reads the cache and never suspends there.
 */
export const useMe = () => {
  const { data: user } = useSuspenseQuery(meQueryOptions);
  return { user };
};
