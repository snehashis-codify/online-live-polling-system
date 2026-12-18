import z from "zod";

export const registerFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name cannot be empty")
    .max(45, "Name must be at most 45 characters"),
  email: z
    .string()
    .trim()
    .max(322, "Email must be at most 322 characters")
    .pipe(z.email("Email must be a valid email address")),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one symbol"),
});

export type RegisterInput = z.infer<typeof registerFormSchema>;
