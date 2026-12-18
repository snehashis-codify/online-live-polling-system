import { useState } from "react";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { AuthIconInput } from "@/features/auth/components/auth-icon-input";
import type { AuthPasswordInputProps } from "@/features/auth/types/auth.types";

/** Icon input with a show/hide toggle for the password. */
export function AuthPasswordInput(props: AuthPasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const ToggleIcon = visible ? MdVisibilityOff : MdVisibility;

  return (
    <AuthIconInput
      {...props}
      type={visible ? "text" : "password"}
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="flex items-center text-muted-foreground transition-colors hover:text-foreground"
        >
          <ToggleIcon className="size-[18px]" />
        </button>
      }
    />
  );
}
