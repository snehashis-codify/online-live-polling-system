import { queryOptions, useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { pollService } from "@/features/polls/services/poll.service";

export const pollDetailQueryOptions = (pollId: string) =>
  queryOptions({
    queryKey: ["polls", pollId],
    queryFn: async () => {
      const response = await pollService.getById(pollId);
      return response.data;
    },
    // A 4xx (not found, not yours) won't fix itself
    retry: (failureCount, error) =>
      failureCount < 2 && !(isAxiosError(error) && error.response && error.response.status < 500),
  });

/** One of the signed-in user's polls, with its questions and options */
export const usePollDetail = (pollId: string) => {
  const { data, isFetching, refetch } = useQuery(pollDetailQueryOptions(pollId));
  return { poll: data, isLoading: isFetching && !data, refetch };
};
