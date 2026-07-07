import { z } from "zod";
import { optionalPhoneSchema } from "@/lib/validation/purchase";

export const profileUpdateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name is too long"),
  phone: optionalPhoneSchema,
});
