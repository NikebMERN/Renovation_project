import { z } from "zod";
import { services } from "@/data/services";

export const quoteServiceOptions = [
  ...services.map((service) => service.name),
  "Other",
] as unknown as [string, ...string[]];

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}$/,
      "Enter a valid phone number.",
    ),
  email: z.email("Enter a valid email."),
  service: z.enum(quoteServiceOptions, "Choose a service."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a bit more about the job.")
    .max(1000, "Message must be 1000 characters or fewer."),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
