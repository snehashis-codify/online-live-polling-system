import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Marks a request that has already been retried after a refresh, so a second
// 401 on the same request doesn't trigger another refresh (infinite loop)
type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// A 401 from these means bad credentials or a dead refresh token, not an
// expired access token: refreshing would be pointless (or recursive)
const NO_REFRESH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
];

// Shared across concurrent 401s: if five requests fail at once, they all wait
// on one /auth/refresh call. Rotation on the backend invalidates the old
// refresh token, so parallel refreshes would make all but the first fail.
let refreshPromise: Promise<void> | null = null;

const refreshSession = () => {
  if (!refreshPromise) {
    refreshPromise = api
      .post("/auth/refresh")
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

// Lets the app react to a session that can't be recovered (e.g. clear the
// cached user and redirect to /login) without this module importing the router
let onSessionExpired: (() => void) | null = null;
export const setOnSessionExpired = (handler: (() => void) | null) => {
  onSessionExpired = handler;
};

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetriableConfig | undefined;

    const shouldRefresh =
      error.response?.status === 401 &&
      config &&
      !config._retry &&
      !NO_REFRESH_PATHS.some((path) => config.url?.startsWith(path));

    if (!shouldRefresh) return Promise.reject(error);

    config._retry = true;
    try {
      await refreshSession();
    } catch (refreshError) {
      onSessionExpired?.();
      return Promise.reject(refreshError);
    }
    // New access token is in the httpOnly cookie now; just replay the request
    return api(config);
  },
);

export default api;
