import { Link } from "@tanstack/react-router";
import { MdOutlineEqualizer, MdOutlineNotifications, MdOutlineSearch } from "react-icons/md";
import { useMe } from "@/features/auth/hooks/use-me";
import { navItems } from "@/features/polls/constants/dashboard.constants";
import type { DashboardTopBarProps } from "@/features/polls/types/dashboard.types";
import { ThemeToggle } from "@/shared/components/theme/theme-toggle";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";

const navLinkClass =
  "border-b-2 border-transparent py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

/** "Ada Lovelace" → "AL" */
const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");

export function DashboardTopBar({ search, onSearchChange }: DashboardTopBarProps) {
  const { user } = useMe();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-surface">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        {/* Left: brand + nav */}
        <div className="flex items-center gap-10">
          <Link to="/dashboard" className="flex shrink-0 items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <MdOutlineEqualizer className="size-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">LivePoll</span>
            <span className="rounded-full bg-glow px-2 py-0.5 text-xs font-medium text-primary dark:text-ring">
              PRO
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className={navLinkClass}
                  activeProps={{ className: "border-primary! text-primary! font-semibold" }}
                >
                  {item.label}
                </Link>
              ) : (
                // Placeholder until these pages exist
                <button key={item.label} type="button" className={navLinkClass}>
                  {item.label}
                </button>
              ),
            )}
          </nav>
        </div>

        {/* Right: search, actions, profile */}
        <div className="flex items-center gap-2 md:gap-4">
          <div className="relative hidden w-56 sm:block lg:w-72">
            <MdOutlineSearch className="pointer-events-none absolute top-1/2 left-3 size-[18px] -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={search}
              onChange={(event) => onSearchChange?.(event.target.value)}
              placeholder="Search polls or room codes..."
              aria-label="Search polls or room codes"
              className="h-9 rounded-lg bg-card pl-9 dark:bg-card"
            />
          </div>

          <ThemeToggle iconOnly />

          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="relative rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <MdOutlineNotifications className="size-5" />
            <span className="absolute top-2 right-2 size-2 rounded-full bg-primary" />
          </Button>

          <div className="flex items-center gap-2 border-l border-border pl-2 md:pl-4">
            <Avatar>
              <AvatarFallback className="bg-glow text-xs font-semibold text-primary dark:text-ring">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium lg:inline">{user.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
