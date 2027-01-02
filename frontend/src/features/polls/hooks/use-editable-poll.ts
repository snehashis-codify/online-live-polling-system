import { useQuery } from "@tanstack/react-query";
import { pollDetailQueryOptions } from "@/features/polls/hooks/use-poll-detail";

/** One poll, always freshly loaded, to fill the edit form */
export const useEditablePoll = (pollId: string) => {
  const { data, isFetching, isFetchedAfterMount, refetch } = useQuery({
    ...pollDetailQueryOptions(pollId),
    // Load on every visit, but never in the background while the user is editing
    staleTime: Infinity,
    refetchOnMount: "always",
  });

  // The form reads its values once, so don't hand it a cached copy from an earlier visit
  return {
    poll: isFetchedAfterMount ? data : undefined,
    isLoading: isFetching,
    refetch,
  };
};
