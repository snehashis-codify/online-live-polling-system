import { queryOptions, useQuery } from "@tanstack/react-query";
import { pollService } from "@/features/polls/services/poll.service";
import { toDashboardPoll } from "@/features/polls/lib/to-dashboard-poll";
import type { PollListItem } from "@/features/polls/types/dashboard.types";

export const pollsQueryOptions = queryOptions({
  queryKey: ["polls"],
  queryFn: async () => {
    const response = await pollService.getAll();
    return response.data;
  },
});

// Outside the hook so `select` keeps a stable reference and only reruns when data changes
const toDashboardPolls = (polls: PollListItem[]) => polls.map(toDashboardPoll);

/** The signed-in user's polls, shaped for the dashboard */
export const usePolls = () => {
  const { data, isPending, isError, refetch } = useQuery({
    ...pollsQueryOptions,
    select: toDashboardPolls,
  });
  return { polls: data ?? [], isPending, isError, refetch };
};
