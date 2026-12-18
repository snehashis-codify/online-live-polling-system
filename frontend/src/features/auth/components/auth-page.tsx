import { MdBarChart, MdHelpOutline, MdVerifiedUser } from "react-icons/md";
import { ThemeToggle } from "@/shared/components/theme/theme-toggle";
import { AuthCard } from "@/features/auth/components/auth-card";

export default function AuthPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <header className="z-10 flex w-full items-center justify-between px-4 py-6 sm:px-8">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_16px_-2px_color-mix(in_oklab,var(--primary)_25%,transparent)]">
            <MdBarChart className="size-5" />
          </div>
          <span className="text-base font-bold tracking-tight">LivePoll</span>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex w-full flex-1 items-center justify-center px-4 py-8">
        <div className="relative flex w-full flex-col items-center justify-center">
          {/* Ambient glow */}
          <div className="pointer-events-none absolute -top-32 size-96 rounded-full bg-glow/40 opacity-70 blur-[120px] dark:bg-glow/20" />
          <div className="pointer-events-none absolute -bottom-32 size-80 rounded-full bg-primary/10 opacity-50 blur-[100px]" />

          {/* Utility bar */}
          <div className="relative mb-4 flex w-full max-w-md flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs whitespace-nowrap font-medium text-muted-foreground">
            <div className="flex items-center gap-1">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              <span className="tracking-wide">System Online • v2.4</span>
            </div>
            <div className="flex items-center gap-3">
              <a href="#help" className="flex items-center gap-1 transition-colors hover:text-primary">
                <MdHelpOutline className="size-4" />
                <span>Assistance</span>
              </a>
              <span className="text-border">•</span>
              <div className="flex items-center gap-1 font-semibold text-primary">
                <MdVerifiedUser className="size-4" />
                <span>Secure Session</span>
              </div>
            </div>
          </div>

          <AuthCard />

          <p className="relative mt-4 w-full max-w-md text-center text-[11px] leading-relaxed text-muted-foreground">
            By continuing, you agree to LivePoll&apos;s{" "}
            <a href="#terms" className="text-primary underline transition-colors hover:text-primary/80">
              Terms of Service
            </a>{" "}
            and acknowledge our{" "}
            <a href="#privacy" className="text-primary underline transition-colors hover:text-primary/80">
              Privacy Policy
            </a>
            .
          </p>

          {/* Live room peek card */}
          <div className="relative mt-6 flex w-full max-w-md items-center justify-between gap-2 rounded-xl bg-surface p-4">
            <div className="flex min-w-0 items-center gap-2">
              <span className="size-2.5 shrink-0 animate-ping rounded-full bg-primary" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                  Active Broadcast Room
                </p>
                <p className="truncate text-base font-semibold">
                  Keynote #402: Scalable Micro-frontends
                </p>
              </div>
            </div>
            <span className="rounded bg-secondary px-2 py-1 text-[11px] whitespace-nowrap">
              1,842 Live
            </span>
          </div>
        </div>
      </main>

      <footer className="flex w-full flex-col items-center justify-between gap-2 px-4 py-6 text-[11px] text-muted-foreground sm:flex-row sm:px-8">
        <div className="flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-primary" />
          <span>Encrypted end-to-end voting protocol</span>
        </div>
        <div>© 2025 LivePoll Inc. All rights reserved.</div>
      </footer>
    </div>
  );
}
