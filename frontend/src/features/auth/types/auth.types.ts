import type { ComponentProps, ReactNode } from "react";
import type { IconType } from "react-icons";
import type { authTabs } from "@/features/auth/constants/auth-tabs";

/** "login" | "register" — derived from authTabs so the two can't drift apart. */
export type AuthMode = (typeof authTabs)[number]["value"];

/** Props AuthCard passes to every tab's form */
export type AuthFormProps = {
  /** Switch the card to another tab, e.g. to Log In after registering */
  onSwitchMode: (mode: AuthMode) => void;
};

export type AuthIconInputProps = ComponentProps<"input"> & {
  icon: IconType;
  /** Rendered inside the input on the right, e.g. the password toggle */
  endAdornment?: ReactNode;
};

/** Same as the icon input, minus the props the password input controls itself */
export type AuthPasswordInputProps = Omit<AuthIconInputProps, "type" | "endAdornment">;

/** `data` of POST /auth/register */
export type RegisterResponse = {
  userId: string;
};

/** `data` of GET /auth/me */
export type MeResponse = {
  name: string;
  email: string;
};

/** `data` of POST /auth/login (tokens go in cookies, not the body) */
export type LoginResponse = MeResponse & {
  userId: string;
};

export type AuthFormHeaderProps = {
  heading: string;
  subheading: string;
};

export type AuthErrorBannerProps = {
  title: string;
  message: string;
  onDismiss?: () => void;
};

export type AuthSubmitButtonProps = {
  children: ReactNode;
};
