import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";
import { pollsQueryOptions } from "@/features/polls/hooks/use-polls";
import { toCreatePollInput } from "@/features/polls/lib/to-create-poll-input";
import { pollService } from "@/features/polls/services/poll.service";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import type { CreatePollForm } from "../schemas/create-poll.schema";

export const useUpdatePoll = (pollId: string) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutateAsync: updatePollMutateFunc } = useMutation({
    mutationFn: async (formData: CreatePollForm) => {
      const response = await pollService.update(pollId, toCreatePollInput(formData));
      return response;
    },
    onSuccess: async (data) => {
      toast.success(data.message);
      // Marks the list and this poll stale; each reloads when its page opens
      await queryClient.invalidateQueries({
        queryKey: pollsQueryOptions.queryKey,
        refetchType: "none",
      });
      await navigate({ to: "/dashboard" });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
  return { updatePollMutateFunc };
};
