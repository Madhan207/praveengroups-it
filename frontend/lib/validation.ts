import { z } from "zod";
import type { EnquiryType } from "./types";

const baseEnquiryFields = {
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
  message: z.string().trim().max(3000),
  website: z.string().max(0).optional(),
};

function createEnquirySchema(options: { forceCollaboration?: boolean; allowEmptyMessage?: boolean } = {}) {
  return z.object(baseEnquiryFields).superRefine((data, ctx) => {
    const needsMessage = !options.allowEmptyMessage && data.enquiry_type !== "updates_subscription";
    if (needsMessage && data.message.trim().length < 10) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message: "Please provide a brief description (at least 10 characters).",
      });
    }

    const needsCollaboration =
      options.forceCollaboration || data.enquiry_type === "community_collaboration";
    if (needsCollaboration && (!data.collaboration_type || data.collaboration_type.trim().length < 2)) {
      ctx.addIssue({
        code: "custom",
        path: ["collaboration_type"],
        message: "Please choose a collaboration category.",
      });
    }
  });
}

export const enquirySchema = createEnquirySchema();
export const communityCollaborationSchema = createEnquirySchema({ forceCollaboration: true });
export const updatesSubscriptionSchema = createEnquirySchema({ allowEmptyMessage: true });

export function getEnquirySchema(type: EnquiryType) {
  if (type === "community_collaboration") return communityCollaborationSchema;
  if (type === "updates_subscription") return updatesSubscriptionSchema;
  return enquirySchema;
}

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
export type CommunityCollaborationValues = z.infer<typeof communityCollaborationSchema>;
export type UpdatesSubscriptionValues = z.infer<typeof updatesSubscriptionSchema>;
