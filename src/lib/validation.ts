import { z } from "zod";
import { calculateAgeFromDob } from "./utils";

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Please enter your email address or phone number."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z.object({
  role: z.enum(["bride", "groom"]),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be under 80 characters."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number looks too long."),
  dateOfBirth: z
    .string()
    .min(1, "Please select your date of birth.")
    .refine((val) => {
      const age = calculateAgeFromDob(val);
      return !Number.isNaN(age) && age >= 18;
    }, "Members must be at least 18 years old."),
  gender: z.enum(["bride", "groom"]),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Z]/, "Include at least one uppercase letter.")
    .regex(/[0-9]/, "Include at least one number."),
  acceptTerms: z
    .boolean()
    .refine((val) => val === true, "Please accept the Terms and Privacy Policy."),
});

export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Please enter the complete 6-digit code."),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a subject."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a few more details so we can help you thoughtfully."),
});
