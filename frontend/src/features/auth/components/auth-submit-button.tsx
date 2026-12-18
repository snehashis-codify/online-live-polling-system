import { MdBolt } from "react-icons/md";
import { Button } from "@/shared/components/ui/button";
import type { AuthSubmitButtonProps } from "@/features/auth/types/auth.types";

export function AuthSubmitButton({ children }: AuthSubmitButtonProps) {
  return (
    <Button
      type="submit"
      className="mt-2 h-11 w-full gap-1.5 rounded-lg text-base font-semibold shadow-[0_4px_20px_-2px_color-mix(in_oklab,var(--primary)_35%,transparent)] hover:bg-primary/90 active:scale-[0.99]"
    >
      <MdBolt className="size-5" />
      <span>{children}</span>
    </Button>
  );
}
