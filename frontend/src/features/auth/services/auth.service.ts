import api from "@/shared/lib/api-client";
import type { ApiResponse } from "@/shared/types/api.types";
import type { RegisterInput } from "@/features/auth/schemas/register.schema";
import type { LoginInput } from "@/features/auth/schemas/login.schema";
import type {
  LoginResponse,
  MeResponse,
  RegisterResponse,
} from "@/features/auth/types/auth.types";
import type { AxiosResponse } from "axios";

const AUTH_PREFIX = "/auth";

export const authService = {
  register: async (input: RegisterInput) => {
    const res = await api.post<
      ApiResponse<RegisterResponse>,
      AxiosResponse<ApiResponse<RegisterResponse>>,
      RegisterInput
    >(`${AUTH_PREFIX}/register`, input);
    return res.data;
  },

  /** Sets the httpOnly auth cookies; the body carries only the user */
  login: async (input: LoginInput) => {
    const res = await api.post<
      ApiResponse<LoginResponse>,
      AxiosResponse<ApiResponse<LoginResponse>>,
      LoginInput
    >(`${AUTH_PREFIX}/login`, input);
    return res.data;
  },

  me: async () => {
    const res = await api.get<ApiResponse<MeResponse>>(`${AUTH_PREFIX}/me`);
    return res.data;
  },
};
