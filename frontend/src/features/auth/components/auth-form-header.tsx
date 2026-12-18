import type { AuthFormHeaderProps } from "@/features/auth/types/auth.types";

export function AuthFormHeader({ heading, subheading }: AuthFormHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl leading-8 font-semibold tracking-tight">{heading}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{subheading}</p>
    </div>
  );
}
