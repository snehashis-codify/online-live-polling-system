import { MdLogin, MdPersonAdd } from "react-icons/md";
import { LoginForm } from "@/features/auth/components/login-form";
import { RegisterForm } from "@/features/auth/components/register-form";

export const authTabs = [
  { value: "login", label: "Log In", icon: MdLogin, Form: LoginForm },
  { value: "register", label: "Register", icon: MdPersonAdd, Form: RegisterForm },
] as const;
