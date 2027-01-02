import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { pollsQueryOptions } from "@/features/polls/hooks/use-polls";
import { pollService } from "@/features/polls/services/poll.service";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";

/** Opens a draft poll for responses for the given number of minutes */
export const useActivatePoll = (pollId: string) => {
  const queryClient = useQueryClient();

  const { mutate: activatePoll, isPending: isActivating } = useMutation({
    mutationFn: (durationMinutes: number) => pollService.activate(pollId, { durationMinutes }),
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
    // Also after an error: the poll may already have been activated in another tab.
    // Returned so the button stays disabled until the page shows the new status.
    onSettled: () => queryClient.invalidateQueries({ queryKey: pollsQueryOptions.queryKey }),
  });
  return { activatePoll, isActivating };
};
