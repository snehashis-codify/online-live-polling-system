import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { authService } from "@/features/auth/services/auth.service";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import type { RegisterInput } from "../schemas/register.schema";

type UseRegisterOptions = {
  /** Runs after the success toast, e.g. to switch the card to the Log In tab */
  onSuccess?: () => void;
};

export const useRegister = ({ onSuccess }: UseRegisterOptions = {}) => {
  const { mutateAsync: registerMutateFunc } = useMutation({
    mutationFn: async (payload: RegisterInput) => {
      const response = await authService.register(payload);
      return response;
    },
    onSuccess: (data) => {
      toast.success(data.message);
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
  return { registerMutateFunc };
};
