"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";

import { submitEnquiry } from "@/lib/api";
import { COMMUNITY_COLLABORATION_OPTIONS } from "@/lib/constants";
import type { EnquiryType } from "@/lib/types";
import {
  communityCollaborationSchema,
  enquirySchema,
  updatesSubscriptionSchema,
  type EnquiryFormValues,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  prefilledService?: string;
  compactUpdates?: boolean;
  submitLabel?: string;
}

const SERVICE_OPTIONS = [
  { value: "", label: "Select a service or division (optional)" },
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "website-development", label: "Website Development" },
  { value: "app-development", label: "App Development" },
  { value: "graphic-design", label: "Graphic Design" },
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "combined-enterprise-solutions", label: "Combined Enterprise Digital Solution" },
  { value: "praveen-transports", label: "Praveen Transports / Logistics" },
  { value: "praveen-events", label: "Praveen Events / DJ & Audio" },
  { value: "praveen-studios-entertainment", label: "Praveen Studios Entertainment" },
  { value: "trust-collaboration", label: "Trust Division / Community" },
  { value: "general-corporate", label: "General Corporate Enquiry" },
];

export function EnquiryForm({
  defaultType = "business",
  prefilledService = "",
  compactUpdates = false,
  submitLabel,
}: EnquiryFormProps) {
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const schema =
    defaultType === "community_collaboration"
      ? communityCollaborationSchema
      : defaultType === "updates_subscription"
        ? updatesSubscriptionSchema
        : enquirySchema;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      enquiry_type: defaultType,
      name: "",
      email: "",
      phone: "",
      company: "",
      service_category: prefilledService,
      collaboration_type: "",
      subject: prefilledService ? `Enquiry: ${prefilledService}` : "",
      message: "",
      website: "",
    },
  });

  const activeType = watch("enquiry_type");

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerSuccess(null);
    setServerError(null);
    try {
      const result = await submitEnquiry(values);
      setServerSuccess(result.message);
      reset({
        enquiry_type: defaultType,
        name: "",
        email: "",
        phone: "",
        company: "",
        service_category: "",
        collaboration_type: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Submission failed. Please check your connection and try again."
      );
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-slate-grey/25 bg-white px-4 py-2.5 text-sm text-deep-navy placeholder:text-slate-grey/60 transition-colors focus:border-royal-blue focus:outline-none focus:ring-2 focus:ring-royal-blue/25";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${defaultType}`}>Leave this field empty</label>
        <input
          id={`website-${defaultType}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverSuccess && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submitted Successfully</p>
            <p className="mt-0.5">{serverSuccess}</p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submission Error</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {!compactUpdates &&
        defaultType !== "community_collaboration" && (
          <div>
            <label
              htmlFor={`enquiry_type-${defaultType}`}
              className="block text-sm font-medium text-deep-navy"
            >
              Enquiry Type
            </label>
            <select
              id={`enquiry_type-${defaultType}`}
              className={inputBase}
              {...register("enquiry_type")}
            >
              <option value="business">Business Enquiry</option>
              <option value="service">Service / Package Enquiry</option>
              <option value="custom_quote">Custom Quotation Request</option>
              <option value="general">General Enquiry</option>
            </select>
          </div>
        )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${defaultType}`}
            className="block text-sm font-medium text-deep-navy"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`name-${defaultType}`}
            type="text"
            required
            placeholder="Your full name"
            className={inputBase}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`email-${defaultType}`}
            className="block text-sm font-medium text-deep-navy"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={`email-${defaultType}`}
            type="email"
            required
            placeholder="you@company.com"
            className={inputBase}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      {!compactUpdates && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`phone-${defaultType}`}
                className="block text-sm font-medium text-deep-navy"
              >
                Phone Number
              </label>
              <input
                id={`phone-${defaultType}`}
                type="tel"
                placeholder="+91 ..."
                className={inputBase}
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`company-${defaultType}`}
                className="block text-sm font-medium text-deep-navy"
              >
                Company / Organization
              </label>
              <input
                id={`company-${defaultType}`}
                type="text"
                placeholder="Your company or institution"
                className={inputBase}
                {...register("company")}
              />
            </div>
          </div>

          {activeType === "community_collaboration" ? (
            <div>
              <label
                htmlFor={`collaboration_type-${defaultType}`}
                className="block text-sm font-medium text-deep-navy"
              >
                Collaboration Role <span className="text-red-600">*</span>
              </label>
              <select
                id={`collaboration_type-${defaultType}`}
                className={inputBase}
                aria-invalid={!!errors.collaboration_type}
                {...register("collaboration_type")}
              >
                <option value="">Select how you wish to collaborate</option>
                {COMMUNITY_COLLABORATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.collaboration_type && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.collaboration_type.message}
                </p>
              )}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`service_category-${defaultType}`}
                  className="block text-sm font-medium text-deep-navy"
                >
                  Service Category
                </label>
                {prefilledService &&
                !SERVICE_OPTIONS.some((opt) => opt.value === prefilledService) ? (
                  <input
                    id={`service_category-${defaultType}`}
                    type="text"
                    className={inputBase}
                    {...register("service_category")}
                  />
                ) : (
                  <select
                    id={`service_category-${defaultType}`}
                    className={inputBase}
                    {...register("service_category")}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div>
                <label
                  htmlFor={`subject-${defaultType}`}
                  className="block text-sm font-medium text-deep-navy"
                >
                  Subject
                </label>
                <input
                  id={`subject-${defaultType}`}
                  type="text"
                  placeholder="How can we help?"
                  className={inputBase}
                  {...register("subject")}
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor={`message-${defaultType}`}
              className="block text-sm font-medium text-deep-navy"
            >
              Requirement / Message <span className="text-red-600">*</span>
            </label>
            <textarea
              id={`message-${defaultType}`}
              rows={4}
              required
              placeholder="Share your requirements, project scope, or collaboration proposal..."
              className={inputBase}
              aria-invalid={!!errors.message}
              {...register("message")}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
            )}
          </div>
        </>
      )}

      <Button type="submit" loading={isSubmitting} size="lg" className="w-full sm:w-auto">
        {submitLabel ||
          (compactUpdates
            ? "Subscribe for Updates"
            : activeType === "community_collaboration"
              ? "Submit Collaboration Request"
              : "Send Enquiry")}
      </Button>
    </form>
  );
}
