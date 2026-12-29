import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";
import { pollsQueryOptions } from "@/features/polls/hooks/use-polls";
import { toCreatePollInput } from "@/features/polls/lib/to-create-poll-input";
import { pollService } from "@/features/polls/services/poll.service";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import type { CreatePollForm } from "../schemas/create-poll.schema";

export const useCreatePoll = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutateAsync: createPollMutateFunc } = useMutation({
    mutationFn: async (formData: CreatePollForm) => {
      const response = await pollService.create(toCreatePollInput(formData));
      return response;
    },
    onSuccess: async (data) => {
      toast.success(data.message);
      // The cached dashboard list doesn't have the new poll yet
      await queryClient.invalidateQueries({ queryKey: pollsQueryOptions.queryKey });
      await navigate({ to: "/dashboard" });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
  return { createPollMutateFunc };
};
