import { Link } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { MdBolt, MdLogin } from "react-icons/md";
import { DashboardToolbar } from "@/features/polls/components/dashboard-toolbar";
import { DashboardTopBar } from "@/features/polls/components/dashboard-top-bar";
import { PollCard } from "@/features/polls/components/poll-card";
import { PollListRow } from "@/features/polls/components/poll-list-row";
import { StatCard } from "@/features/polls/components/stat-card";
import {
  dashboardCardClass,
  outlineButtonClass,
} from "@/features/polls/constants/dashboard-classes";
import { usePolls } from "@/features/polls/hooks/use-polls";
import { mockStats } from "@/features/polls/mocks/dashboard.mock";
import type {
  DashboardPoll,
  DashboardStat,
  PollFilter,
  PollSort,
  PollView,
} from "@/features/polls/types/dashboard.types";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { cn } from "@/shared/lib/utils";

const sorters: Record<PollSort, (a: DashboardPoll, b: DashboardPoll) => number> = {
  // The API doesn't return these yet: equal values keep the API's order
  recent: (a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""),
  responses: (a, b) => (b.responses ?? 0) - (a.responses ?? 0),
  alphabetical: (a, b) => a.title.localeCompare(b.title),
};

/** Empty / error box in place of the poll list */
function PollsMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
      {children}
    </div>
  );
}

export default function PollsDashboardPage() {
  const { polls, isPending, isError, refetch } = usePolls();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<PollFilter>("all");
  const [sort, setSort] = useState<PollSort>("recent");
  const [view, setView] = useState<PollView>("grid");

  const visiblePolls = useMemo(() => {
    const query = search.trim().toLowerCase();
    return polls
      .filter((poll) => filter === "all" || poll.status === filter)
      .filter(
        (poll) =>
          !query ||
          poll.title.toLowerCase().includes(query) ||
          poll.code?.toLowerCase().includes(query),
      )
      .sort(sorters[sort]);
  }, [polls, search, filter, sort]);

  const stats: DashboardStat[] = [
    {
      label: "Active Polls",
      value: isPending ? "–" : String(polls.filter((poll) => poll.status === "active").length),
      live: true,
    },
    ...mockStats,
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopBar search={search} onSearchChange={setSearch} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 md:space-y-10 md:px-8 md:py-10">
        {/* Page header */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-[32px] md:leading-10">
              My Polls
            </h1>
            <p className="mt-1 text-muted-foreground">
              Manage, launch, and monitor your live audience polls.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" className={cn(outlineButtonClass, "flex items-center gap-1 px-4 py-2.5")}>
              <MdLogin className="size-[18px]" />
              Join Room
            </button>
            <Link
              to="/polls/new"
              className="flex items-center gap-1 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MdBolt className="size-[18px]" />
              Create New Poll
            </Link>
          </div>
        </section>

        {/* Summary stats */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </section>

        <DashboardToolbar
          polls={polls}
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
          view={view}
          onViewChange={setView}
        />

        {/* Polls */}
        {isPending ? (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-52 rounded-2xl" />
            ))}
          </section>
        ) : isError ? (
          <PollsMessage>
            <p>Couldn&apos;t load your polls.</p>
            <button
              type="button"
              onClick={() => refetch()}
              className={cn(outlineButtonClass, "px-4 py-2")}
            >
              Try again
            </button>
          </PollsMessage>
        ) : polls.length === 0 ? (
          <PollsMessage>You haven&apos;t created any polls yet.</PollsMessage>
        ) : visiblePolls.length === 0 ? (
          <PollsMessage>No polls match your filters.</PollsMessage>
        ) : view === "grid" ? (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {visiblePolls.map((poll) => (
              <PollCard key={poll.id} poll={poll} />
            ))}
          </section>
        ) : (
          <ul className={cn(dashboardCardClass, "divide-y divide-border overflow-hidden")}>
            {visiblePolls.map((poll) => (
              <PollListRow key={poll.id} poll={poll} />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
