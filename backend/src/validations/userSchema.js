import { z } from "zod";

export const signUpSchema = z.object({
  email: z.string("Not a valid an email")
    .email()
    .lowercase()
    .trim()
    .max(254),
  username: z.string()
    .trim()
    .min(5, "Username should be of 5 charaters long")
    .max(8, "Username cannot be longer that 8 charaters"),
  password:  z.string()
    .min(8, "Password to weak! Use atleast 8 charaters")
    .max(100),
  role: z.enum(["RESPONDER", "ADMIN"]).default("RESPONDER")
})

export const loginSchema = z.object({
  username: z.string()
    .trim()
    .min(1, "Username is required")
    .max(50, "Username is too long"),
  password: z.string()
    .min(1, "Password is required")
    .max(100, "Password is too long"),
});
