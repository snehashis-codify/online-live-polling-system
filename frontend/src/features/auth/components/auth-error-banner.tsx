import { MdClose, MdErrorOutline } from "react-icons/md";
import type { AuthErrorBannerProps } from "@/features/auth/types/auth.types";

/** Banner for server errors (401 / 409). Field-level zod errors go under each field. */
export function AuthErrorBanner({ title, message, onDismiss }: AuthErrorBannerProps) {
  return (
    <div
      role="alert"
      className="mb-6 flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-destructive"
    >
      <MdErrorOutline className="mt-0.5 size-5 shrink-0" />
      <div className="flex-1">
        <p className="text-xs leading-tight font-semibold">{title}</p>
        <p className="mt-0.5 text-[11px] leading-[14px] opacity-90">{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
          className="opacity-70 hover:opacity-100"
        >
          <MdClose className="size-4" />
        </button>
      )}
    </div>
  );
}
