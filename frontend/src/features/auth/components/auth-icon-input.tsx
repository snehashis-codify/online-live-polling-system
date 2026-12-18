import { Input } from "@/shared/components/ui/input";
import { cn } from "@/shared/lib/utils";
import { inputClass } from "@/features/auth/constants/auth-classes";
import type { AuthIconInputProps } from "@/features/auth/types/auth.types";

/** Text input with a leading icon and an optional trailing slot, styled to the auth mockup. */
export function AuthIconInput({
  icon: Icon,
  endAdornment,
  className,
  ...props
}: AuthIconInputProps) {
  return (
    <div className="relative flex items-center">
      <Icon className="pointer-events-none absolute left-3 size-[18px] text-muted-foreground" />
      <Input className={cn(inputClass, endAdornment && "pr-10", className)} {...props} />
      {endAdornment && <div className="absolute right-3 flex items-center">{endAdornment}</div>}
    </div>
  );
}
