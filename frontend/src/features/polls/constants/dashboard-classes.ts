/** Card surface shared by stat cards and poll cards */
export const dashboardCardClass = "rounded-xl border border-border bg-card text-card-foreground";

/** Outlined button used in the page header and card footers */
export const outlineButtonClass =
  "rounded-lg border border-border bg-card text-sm font-medium text-foreground " +
  "transition-colors hover:bg-accent";

/** Segmented control container (filter tabs, view toggle) */
export const segmentGroupClass = "inline-flex items-center gap-1 rounded-xl border border-border bg-secondary p-1";

/** One segment; pair with `segmentActiveClass` when selected */
export const segmentClass =
  "rounded-lg border border-transparent text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

export const segmentActiveClass = "border-border bg-card text-foreground shadow-xs";
