import type { ReactNode } from "react";

/** Empty / error box shown in place of poll content */
export function PollsMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
      {children}
    </div>
  );
}
