import api from "@/shared/lib/api-client";
import type { ApiResponse } from "@/shared/types/api.types";
import type {
  CreatePollInput,
  CreatePollResponse,
  PollDetail,
} from "@/features/polls/types/create-poll.types";
import type { PollListItem } from "@/features/polls/types/dashboard.types";
import type { ActivatePollInput } from "@/features/polls/types/poll-detail.types";
import type { AxiosResponse } from "axios";

const POLL_PREFIX = "/poll";

export const pollService = {
  /** Creates the poll as a draft; activating it is a separate call */
  create: async (input: CreatePollInput) => {
    const res = await api.post<
      ApiResponse<CreatePollResponse>,
      AxiosResponse<ApiResponse<CreatePollResponse>>,
      CreatePollInput
    >(`${POLL_PREFIX}/create`, input);
    return res.data;
  },

  /** Drafts only: replaces the whole poll, keeping its share link */
  update: async (pollId: string, input: CreatePollInput) => {
    const res = await api.put<
      ApiResponse<CreatePollResponse>,
      AxiosResponse<ApiResponse<CreatePollResponse>>,
      CreatePollInput
    >(`${POLL_PREFIX}/update/${pollId}`, input);
    return res.data;
  },

  /** Drafts only: makes the poll live until the duration runs out */
  activate: async (pollId: string, input: ActivatePollInput) => {
    const res = await api.patch<
      ApiResponse<null>,
      AxiosResponse<ApiResponse<null>>,
      ActivatePollInput
    >(`${POLL_PREFIX}/activate/${pollId}`, input);
    return res.data;
  },

  /** One of the signed-in user's polls, with its questions and options */
  getById: async (pollId: string) => {
    const res = await api.get<ApiResponse<PollDetail>>(`${POLL_PREFIX}/get/${pollId}`);
    return res.data;
  },

  /** Polls created by the signed-in user */
  getAll: async () => {
    const res = await api.get<ApiResponse<PollListItem[]>>(`${POLL_PREFIX}/get-all-polls`);
    return res.data;
  },
};
