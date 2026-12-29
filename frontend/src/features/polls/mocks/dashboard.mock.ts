import { MdGroups, MdHowToVote, MdMonitorHeart } from "react-icons/md";
import type { DashboardStat } from "@/features/polls/types/dashboard.types";

// Placeholder stats: the API doesn't return votes, participants or engagement yet.
// "Active Polls" is counted from GET /poll/get-all-polls in the dashboard page.

export const mockStats: DashboardStat[] = [
  {
    label: "Total Votes",
    value: "14,892",
    icon: MdHowToVote,
    hint: "+18.4% this week",
    hintAccent: true,
  },
  { label: "Live Participants", value: "1,842", icon: MdGroups, hint: "Keynote #402 active" },
  { label: "Avg. Engagement", value: "87.3%", icon: MdMonitorHeart },
];
