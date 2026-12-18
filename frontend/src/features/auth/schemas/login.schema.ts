import z from "zod";

export const loginInputSchema = z.object({
  email: z.string().trim().pipe(z.email("Email must be a valid email address")),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one symbol"),
});

export type LoginInput = z.infer<typeof loginInputSchema>;
