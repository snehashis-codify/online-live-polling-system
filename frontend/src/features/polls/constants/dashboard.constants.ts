import { MdPresentToAll, MdRocketLaunch } from "react-icons/md";
import type {
  NavItem,
  PollCardAction,
  PollFilter,
  PollSort,
  PollStatus,
} from "@/features/polls/types/dashboard.types";

export const navItems: NavItem[] = [
  { label: "My Polls", to: "/dashboard" },
  { label: "Live Sessions" },
  { label: "Analytics" },
  { label: "Templates" },
];

export const filterTabs: { value: PollFilter; label: string }[] = [
  { value: "all", label: "All Polls" },
  { value: "active", label: "Live" },
  { value: "draft", label: "Drafts" },
  { value: "closed", label: "Closed" },
];

export const sortOptions: { value: PollSort; label: string }[] = [
  { value: "recent", label: "Recently Updated" },
  { value: "responses", label: "Most Responses" },
  { value: "alphabetical", label: "Alphabetical" },
];

/** Footer buttons of a poll card, by status */
export const pollCardActions: Record<PollStatus, PollCardAction[]> = {
  active: [
    { label: "Present", icon: MdPresentToAll, primary: true },
    { label: "Results" },
    { label: "Share" },
  ],
  draft: [
    // Opens the detail page, where the duration is picked and the poll activated
    { label: "Launch", icon: MdRocketLaunch, primary: true, to: "/polls/$pollId/details" },
    { label: "Edit", to: "/polls/$pollId/edit" },
    { label: "More" },
  ],
  // Closed polls have no filled button: "View Results" is outlined but stretches
  closed: [{ label: "View Results" }, { label: "Duplicate" }],
};
