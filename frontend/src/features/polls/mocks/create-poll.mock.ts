import type { DraftPoll } from "@/features/polls/types/create-poll.types";

// Pre-filled draft from the mockup. Question 2 has a single option on purpose,
// so the "Too few options" error shows. Replace with an empty draft when the API is wired.

export const mockDraftPoll: DraftPoll = {
  title: "Q3 Engineering Architecture Feedback",
  responseMode: "anonymous",
  questions: [
    {
      id: "q1",
      title: "Which micro-frontend pattern should we standardize on for Q3?",
      type: "radio",
      required: true,
      options: [
        { id: "q1-o1", title: "Module Federation (Webpack 5)" },
        { id: "q1-o2", title: "Single-SPA Framework" },
        { id: "q1-o3", title: "Web Components / Custom Elements" },
      ],
    },
    {
      id: "q2",
      title: "Which areas need the most tooling investment?",
      type: "checkbox",
      required: false,
      options: [{ id: "q2-o1", title: "CI/CD Pipeline Speed" }],
    },
  ],
};
