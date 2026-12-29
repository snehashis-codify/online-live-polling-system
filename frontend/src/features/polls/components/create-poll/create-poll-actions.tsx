import { useFormContext } from "react-hook-form";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import { Button } from "@/shared/components/ui/button";

/** The submit button, shown at the top and bottom of the form. Must be inside the create poll form. */
export function CreatePollActions() {
  const {
    formState: { isSubmitting },
  } = useFormContext<CreatePollForm>();

  return (
    <Button
      type="submit"
      // Each submit creates a poll, so block double clicks
      disabled={isSubmitting}
      size="lg"
      className="rounded-lg px-5"
    >
      {isSubmitting ? "Creating..." : "Create Poll"}
    </Button>
  );
}
