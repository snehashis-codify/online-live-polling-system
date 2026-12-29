import { useFormContext } from "react-hook-form";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";
import type { CreatePollActionsProps } from "@/features/polls/types/create-poll.types";
import { Button } from "@/shared/components/ui/button";

/** The submit button, shown at the top and bottom of the form. Must be inside the poll form. */
export function CreatePollActions({ submitLabel, submittingLabel }: CreatePollActionsProps) {
  const {
    formState: { isSubmitting },
  } = useFormContext<CreatePollForm>();

  return (
    <Button
      type="submit"
      // Block double clicks: on the create page each submit creates a poll
      disabled={isSubmitting}
      size="lg"
      className="rounded-lg px-5"
    >
      {isSubmitting ? submittingLabel : submitLabel}
    </Button>
  );
}
