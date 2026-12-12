import { z } from "zod";

export const enquirySchema = z.object({
  enquiry_type: z.enum([
    "business",
    "service",
    "general",
    "community_collaboration",
    "updates_subscription",
    "custom_quote",
  ]),
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(150),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^[+\d\s()-]{7,25}$/.test(val), {
      message: "Please enter a valid phone number.",
    }),
  company: z.string().trim().max(160).optional(),
  service_category: z.string().trim().max(160).optional(),
  collaboration_type: z.string().trim().max(120).optional(),
  subject: z.string().trim().max(220).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a brief description (at least 10 characters).")
    .max(3000),
  website: z.string().max(0).optional(),
});

export const communityCollaborationSchema = enquirySchema.extend({
  enquiry_type: z.literal("community_collaboration"),
  collaboration_type: z
    .string()
    .trim()
    .min(2, "Please choose a collaboration category."),
});

export const updatesSubscriptionSchema = z.object({
  enquiry_type: z.literal("updates_subscription"),
  name: z.string().trim().min(2, "Please enter your name.").max(150),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  message: z.string().optional(),
  website: z.string().max(0).optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
export type CommunityCollaborationValues = z.infer<typeof communityCollaborationSchema>;
export type UpdatesSubscriptionValues = z.infer<typeof updatesSubscriptionSchema>;
