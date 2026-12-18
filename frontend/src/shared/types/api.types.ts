/** Every backend success body is `{ message, data }` (see backend ApiResponse) */
export type ApiResponse<T> = {
  message: string;
  data: T;
};

/**
 * Backend error body: ApiError → `{ success, errors }` (validation errors are
 * one entry per field), unknown errors → `{ success, message }`
 */
export type ApiErrorBody = {
  success: false;
  errors?: string[];
  message?: string;
};
