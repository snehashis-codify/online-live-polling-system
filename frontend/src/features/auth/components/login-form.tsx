import { useId } from "react";
import { MdLockOutline, MdMailOutline } from "react-icons/md";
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
import { useForm } from "react-hook-form";
import {
  loginInputSchema,
  type LoginInput,
} from "@/features/auth/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/use-login";

export function LoginForm() {
  const id = useId();
  const { loginMutateFunc } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginInputSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData: LoginInput) => {
    try {
      await loginMutateFunc(formData);
    } catch {
      // Already reported: useLogin's onError shows the toast
    }
  };
  return (
    <div>
      <AuthFormHeader
        heading="Welcome back"
        subheading="Enter your credentials to control active broadcast polls."
      />

      {/* Server errors: render <AuthErrorBanner /> here */}

      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="gap-4">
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
            <div className="flex items-center justify-between">
              <FieldLabel
                htmlFor={`${id}-password`}
                className="text-xs text-muted-foreground"
              >
                Password
              </FieldLabel>
              <a
                href="#forgot"
                className="text-[11px] font-medium text-primary transition-colors hover:text-primary/80"
              >
                Forgot password?
              </a>
            </div>
            <AuthPasswordInput
              icon={MdLockOutline}
              id={`${id}-password`}
              {...register("password")}
              autoComplete="current-password"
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

          <AuthSubmitButton>Sign In to LivePoll</AuthSubmitButton>
        </FieldGroup>
      </form>
    </div>
  );
}
