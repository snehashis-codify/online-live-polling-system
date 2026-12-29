import { useFormContext, type FieldPath } from "react-hook-form";
import type { CreatePollForm } from "@/features/polls/schemas/create-poll.schema";

/** `register` for the create poll form that validates only this field, as the user types */
export const useRegisterField = () => {
  const { register, trigger } = useFormContext<CreatePollForm>();

  return (name: FieldPath<CreatePollForm>) =>
    register(name, { onChange: () => trigger(name) });
};
