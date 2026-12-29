import { MdGridView, MdViewList } from "react-icons/md";
import {
  segmentActiveClass,
  segmentClass,
  segmentGroupClass,
} from "@/features/polls/constants/dashboard-classes";
import { filterTabs, sortOptions } from "@/features/polls/constants/dashboard.constants";
import type { DashboardToolbarProps, PollSort, PollView } from "@/features/polls/types/dashboard.types";
import { NativeSelect, NativeSelectOption } from "@/shared/components/ui/native-select";
import { cn } from "@/shared/lib/utils";

const viewOptions: { value: PollView; label: string; icon: typeof MdGridView }[] = [
  { value: "grid", label: "Grid view", icon: MdGridView },
  { value: "list", label: "List view", icon: MdViewList },
];

/** Status filter tabs on the left; sort and grid/list toggle on the right. */
export function DashboardToolbar({
  polls,
  filter,
  onFilterChange,
  sort,
  onSortChange,
  view,
  onViewChange,
}: DashboardToolbarProps) {
  const countFor = (value: (typeof filterTabs)[number]["value"]) =>
    value === "all" ? polls.length : polls.filter((poll) => poll.status === value).length;

  return (
    <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div role="tablist" aria-label="Filter polls" className={cn(segmentGroupClass, "flex-wrap self-start")}>
        {filterTabs.map((tab) => {
          const isActive = tab.value === filter;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(tab.value)}
              className={cn(segmentClass, "px-3.5 py-1.5", isActive && segmentActiveClass)}
            >
              {tab.label} ({countFor(tab.value)})
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <NativeSelect
          size="sm"
          aria-label="Sort polls"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as PollSort)}
          className="[&_select]:rounded-lg [&_select]:bg-card [&_select]:font-medium dark:[&_select]:bg-card"
        >
          {sortOptions.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>

        <div className={cn(segmentGroupClass, "rounded-lg")}>
          {viewOptions.map(({ value, label, icon: Icon }) => {
            const isActive = value === view;
            return (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={isActive}
                onClick={() => onViewChange(value)}
                className={cn(segmentClass, "rounded-md p-1.5", isActive && cn(segmentActiveClass, "text-primary"))}
              >
                <Icon className="size-[18px]" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
