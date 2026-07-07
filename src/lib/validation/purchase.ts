import { z } from "zod";
import { PLANS } from "@/lib/plans";

const phoneSchema = z
  .string()
  .trim()
  .regex(/^\d{10}$/, "Phone number must be exactly 10 digits");

export const optionalPhoneSchema = z
  .string()
  .trim()
  .refine((value) => value === "" || /^\d{10}$/.test(value), {
    message: "Phone number must be exactly 10 digits",
  });

const fullNameSchema = z
  .string()
  .trim()
  .min(2, "Full name must be at least 2 characters")
  .max(80, "Full name is too long");

export const purchaseDetailsSchema = z.object({
  fullName: fullNameSchema,
  phone: phoneSchema,
  city: z.string().trim().max(80).optional().or(z.literal("")),
});

export const purchaseSchema = z.object({
  plan: z.enum(PLANS),
  fullName: fullNameSchema,
  phone: phoneSchema,
  city: z.string().trim().max(80).optional().or(z.literal("")),
  upiReference: z.string().trim().max(50).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  screenshotData: z
    .string()
    .min(100, "Payment screenshot is required or could not be read"),
  screenshotMimeType: z
    .string()
    .min(3)
    .refine(
      (value) => value.startsWith("image/") || value === "application/octet-stream",
      "Screenshot must be an image"
    )
    .transform((value) => (value.startsWith("image/") ? value : "image/jpeg")),
});

export type PurchaseFormErrors = Partial<
  Record<"fullName" | "phone" | "city" | "screenshot" | "form", string>
>;

export function validatePurchaseDetails(data: {
  fullName: string;
  phone: string;
  city?: string;
}): PurchaseFormErrors {
  const result = purchaseDetailsSchema.safeParse(data);
  if (result.success) return {};

  const errors: PurchaseFormErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field === "fullName" || field === "phone" || field === "city") {
      errors[field] = issue.message;
    }
  }
  return errors;
}

export function formatPurchaseApiError(error: unknown): string {
  if (error && typeof error === "object" && "fieldErrors" in error) {
    const fieldErrors = error.fieldErrors as Record<string, string[] | undefined>;
    const screenshot = fieldErrors.screenshotData?.[0];
    if (screenshot) return screenshot;
    const phone = fieldErrors.phone?.[0];
    if (phone) return phone;
    const fullName = fieldErrors.fullName?.[0];
    if (fullName) return fullName;
    const first = Object.values(fieldErrors).flat().filter(Boolean)[0];
    if (first) return first;
  }
  if (error && typeof error === "object" && "error" in error) {
    return String((error as { error: string }).error);
  }
  return "Submission failed";
}

export function mapPurchaseApiFieldErrors(
  fieldErrors?: Record<string, string[] | undefined>
): PurchaseFormErrors {
  if (!fieldErrors) return {};
  return {
    fullName: fieldErrors.fullName?.[0],
    phone: fieldErrors.phone?.[0],
    city: fieldErrors.city?.[0],
    screenshot: fieldErrors.screenshotData?.[0] ?? fieldErrors.screenshotMimeType?.[0],
  };
}
