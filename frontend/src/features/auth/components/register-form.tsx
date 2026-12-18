import { useId } from "react";
import { MdBadge, MdLockOutline, MdMailOutline } from "react-icons/md";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/components/ui/field";
import { AuthFormHeader } from "@/features/auth/components/auth-form-header";
import { AuthIconInput } from "@/features/auth/components/auth-icon-input";
import { AuthPasswordInput } from "@/features/auth/components/auth-password-input";
import { AuthSubmitButton } from "@/features/auth/components/auth-submit-button";
import {
  registerFormSchema,
  type RegisterInput,
} from "@/features/auth/schemas/register.schema";
import { useRegister } from "../hooks/use-register";
import type { AuthFormProps } from "@/features/auth/types/auth.types";

export function RegisterForm({ onSwitchMode }: AuthFormProps) {
  const id = useId();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  // Register doesn't sign in (no auth cookies), so send the user to Log In
  const { registerMutateFunc } = useRegister({
    onSuccess: () => {
      reset();
      onSwitchMode("login");
    },
  });

  const onSubmit = async (formData: RegisterInput) => {
    try {
      await registerMutateFunc(formData);
    } catch {
      // Already reported: useRegister's onError shows the toast
    }
  };

  return (
    <div>
      <AuthFormHeader
        heading="Create an account"
        subheading="Launch interactive real-time polls in seconds."
      />

      {/* Server errors: render <AuthErrorBanner /> here */}

      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="gap-4">
          <Field className="gap-1.5" data-invalid={!!errors.name}>
            <FieldLabel
              htmlFor={`${id}-name`}
              className="text-xs text-muted-foreground"
            >
              Full Name
            </FieldLabel>
            <AuthIconInput
              icon={MdBadge}
              id={`${id}-name`}
              {...register("name")}
              autoComplete="name"
              placeholder="Alex Morgan"
              aria-invalid={!!errors.name}
            />
            <FieldError errors={[errors.name]} />
          </Field>

          <Field className="gap-1.5" data-invalid={!!errors.email}>
            <FieldLabel
              htmlFor={`${id}-email`}
              className="text-xs text-muted-foreground"
            >
              Email Address
            </FieldLabel>
            <AuthIconInput
              icon={MdMailOutline}
              id={`${id}-email`}
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              aria-invalid={!!errors.email}
            />
            <FieldError errors={[errors.email]} />
          </Field>

          <Field className="gap-1.5" data-invalid={!!errors.password}>
            <FieldLabel
              htmlFor={`${id}-password`}
              className="text-xs text-muted-foreground"
            >
              Password
            </FieldLabel>
            <AuthPasswordInput
              icon={MdLockOutline}
              id={`${id}-password`}
              {...register("password")}
              autoComplete="new-password"
              placeholder="Enter your security token"
              aria-invalid={!!errors.password}
            />
            <FieldError errors={[errors.password]} />
          </Field>

          <label className="flex cursor-pointer items-center gap-2 pt-1 select-none">
            <Checkbox defaultChecked name="remember" />
            <span className="text-[11px] text-muted-foreground">
              Remember this workstation for 30 days
            </span>
          </label>

          <AuthSubmitButton>Create Presenter Account</AuthSubmitButton>
        </FieldGroup>
      </form>
    </div>
  );
}
