import { z } from "zod";

/** Shared by the form (browser) and the Worker (server), so both apply the same rules. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Please shorten your name."),
  contact: z
    .string()
    .trim()
    .max(160, "Please enter one email address or phone number.")
    .refine(
      (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?\d[\d\s\-()]{7,18}$/.test(v),
      "Enter an email address or a phone number we can reply to."
    ),
  scope: z.string().trim().max(300, "Please shorten this.").default(""),
  message: z
    .string()
    .trim()
    .min(12, "Tell us a little more, even one sentence.")
    .max(3000, "Please keep this under 3,000 characters."),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    out[issue.path[0] as EnquiryField] ??= issue.message;
  }
  return out;
}
