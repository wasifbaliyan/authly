import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Please enter a valid email address.")
    .check(z.minLength(1, "Email is required.")),
  password: z.string().check(z.minLength(1, "Password is required.")),
});

export const signupSchema = z.object({
  name: z.string().check(z.minLength(1, "Name is required.")),
  email: z
    .email("Please enter a valid email address.")
    .check(z.minLength(1, "Email is required.")),
  password: z
    .string()
    .check(
      z.minLength(1, "Password is required."),
      z.minLength(6, "Password must be at least 6 characters.")
    ),
});

export type LoginFormErrors = Partial<
  Record<keyof z.infer<typeof loginSchema>, string>
>;
export type SignupFormErrors = Partial<
  Record<keyof z.infer<typeof signupSchema>, string>
>;

export function getFieldErrors<T extends Record<string, string>>(
  schema: z.ZodType<T>,
  data: Record<string, string>
): Partial<Record<keyof T, string>> {
  const result = schema.safeParse(data);
  if (result.success) return {};
  const errors: Partial<Record<keyof T, string>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof T;
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}
