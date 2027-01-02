import type { IconType } from "react-icons";

/** Mirrors the backend `poll_status` enum ("active" is shown as "Live") */
export type PollStatus = "draft" | "active" | "closed";

/** `data` item of GET /poll/get-all-polls */
export type PollListItem = {
  id: string;
  title: string;
  status: PollStatus;
  /** ISO timestamp, or null when the poll never expires */
  expTime: string | null;
  /** Submitted responses (with at least one answer), anonymous ones included */
  responseCount: number;
};

/**
 * One poll as the dashboard shows it. The optional fields aren't returned by
 * the API yet; the UI hides them when missing.
 */
export type DashboardPoll = {
  id: string;
  title: string;
  status: PollStatus;
  /** Human label, e.g. "Ends in 2 hours" */
  timeLabel: string;
  /** Room code shown on the card, e.g. "#402-88" */
  code?: string;
  responses?: number;
  /** ISO timestamp, used for "Recently Updated" sorting */
  updatedAt?: string;
};

export type PollFilter = "all" | PollStatus;
export type PollSort = "recent" | "responses" | "alphabetical";
export type PollView = "grid" | "list";

export type DashboardStat = {
  label: string;
  value: string;
  /** Icon in the top-right corner; ignored when `live` is set */
  icon?: IconType;
  /** Small text next to the value */
  hint?: string;
  /** Highlight the hint in the primary color (e.g. growth) */
  hintAccent?: boolean;
  /** Show the pulsing "Live Now" badge instead of an icon */
  live?: boolean;
};

export type PollCardAction = {
  label: string;
  icon?: IconType;
  /** The wide, filled button on the left of the card footer */
  primary?: boolean;
  /** Page the action opens; without it the button does nothing yet */
  to?: "/polls/$pollId/details" | "/polls/$pollId/edit";
};

export type NavItem = {
  label: string;
  /** Only real routes get a path; the rest are placeholders in the mockup */
  to?: "/dashboard";
};

/** Leave both out on pages without a poll list (the search box is then a placeholder) */
export type DashboardTopBarProps = {
  search?: string;
  onSearchChange?: (value: string) => void;
};

export type DashboardToolbarProps = {
  polls: DashboardPoll[];
  filter: PollFilter;
  onFilterChange: (filter: PollFilter) => void;
  sort: PollSort;
  onSortChange: (sort: PollSort) => void;
  view: PollView;
  onViewChange: (view: PollView) => void;
};

export type PollCardProps = {
  poll: DashboardPoll;
};

export type PollListRowProps = {
  poll: DashboardPoll;
};

export type PollMetaProps = {
  poll: DashboardPoll;
  className?: string;
};

export type PollActionsProps = {
  pollId: string;
  status: PollStatus;
  /** "card": full-width footer (grid view); "row": small buttons on the right (list view) */
  layout: "card" | "row";
};

export type PollCodeProps = {
  code?: string;
  className?: string;
};

export type PollTitleProps = {
  poll: DashboardPoll;
};

export type PollStatusBadgeProps = {
  status: PollStatus;
  className?: string;
};

export type StatCardProps = {
  stat: DashboardStat;
};
