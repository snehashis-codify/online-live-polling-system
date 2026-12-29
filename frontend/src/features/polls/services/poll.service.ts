import api from "@/shared/lib/api-client";
import type { ApiResponse } from "@/shared/types/api.types";
import type { PollListItem } from "@/features/polls/types/dashboard.types";

const POLL_PREFIX = "/poll";

export const pollService = {
  /** Polls created by the signed-in user */
  getAll: async () => {
    const res = await api.get<ApiResponse<PollListItem[]>>(`${POLL_PREFIX}/get-all-polls`);
    return res.data;
  },
};
