import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { pollService } from "@/features/polls/services/poll.service";

/** One poll, always freshly loaded, to fill the edit form */
export const useEditablePoll = (pollId: string) => {
  const { data, isFetching, isFetchedAfterMount, refetch } = useQuery({
    queryKey: ["polls", pollId],
    queryFn: async () => {
      const response = await pollService.getById(pollId);
      return response.data;
    },
    // Load on every visit, but never in the background while the user is editing
    staleTime: Infinity,
    refetchOnMount: "always",
    // A 4xx (not found, not yours) won't fix itself
    retry: (failureCount, error) =>
      failureCount < 2 && !(isAxiosError(error) && error.response && error.response.status < 500),
  });

  // The form reads its values once, so don't hand it a cached copy from an earlier visit
  return {
    poll: isFetchedAfterMount ? data : undefined,
    isLoading: isFetching,
    refetch,
  };
};
