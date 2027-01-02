import type { QuestionType } from "@/features/polls/types/create-poll.types";
import type { PollDetailView } from "@/features/polls/types/poll-detail.types";

// Placeholder until the page is connected to GET /poll/get/:pollId

const mockQuestion = (
  id: string,
  questionTitle: string,
  questionType: QuestionType,
  options: string[],
): PollDetailView["questions"][number] => ({
  id,
  questionTitle,
  questionType,
  isMandatory: false,
  options: options.map((title, index) => ({ id: `${id}-o${index + 1}`, title, value: title })),
});

export const mockPollDetail: PollDetailView = {
  title: "Q3 Engineering Architecture Feedback",
  status: "draft",
  sharedLink: "https://livepoll.app/p/774-12",
  code: "#774-12",
  lastEditedLabel: "Last edited 14 mins ago",
  questions: [
    mockQuestion("q1", "Which micro-frontend pattern should we standardize on for Q3?", "radio", [
      "Webpack Module Federation",
      "Single-SPA orchestration",
      "Build-time composition via Monorepo",
      "Web Components / Custom Elements",
    ]),
    mockQuestion("q2", "Which areas need the most tooling investment?", "checkbox", [
      "CI/CD pipeline build & deploy speed",
      "Automated E2E & visual regression testing",
      "Local development environment & hot reload",
      "Distributed tracing & observability",
    ]),
  ],
};
