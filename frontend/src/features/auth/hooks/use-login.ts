import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";
import { authService } from "@/features/auth/services/auth.service";
import { meQueryOptions } from "@/features/auth/hooks/use-me";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import type { LoginInput } from "../schemas/login.schema";

export const useLogin = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutateAsync: loginMutateFunc } = useMutation({
    mutationFn: async (payload: LoginInput) => {
      const response = await authService.login(payload);
      return response;
    },
    onSuccess: async (data) => {
      toast.success(data.message);
      // Prime the /me cache with the logged-in user so the _authenticated
      // guard doesn't refetch it right after login
      const { name, email } = data.data;
      queryClient.setQueryData(meQueryOptions.queryKey, { name, email });
      await navigate({ to: "/dashboard", replace: true });
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error));
    },
  });
  return { loginMutateFunc };
};
