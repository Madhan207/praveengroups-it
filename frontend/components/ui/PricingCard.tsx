import React from "react";
import { Check, Star } from "lucide-react";

import { buildPlanWhatsAppUrl } from "@/lib/constants";
import type { PackageItem } from "@/lib/types";
import { Button } from "./Button";

interface PricingCardProps {
  pkg: PackageItem;
  categoryName?: string;
}

export function PricingCard({ pkg, categoryName }: PricingCardProps) {
  const whatsappUrl = buildPlanWhatsAppUrl(pkg, categoryName);

  return (
    <article
      className={`relative flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
        pkg.is_recommended
          ? "border-royal-blue bg-white shadow-card-hover ring-1 ring-royal-blue/20"
          : "border-slate-grey/20 bg-white shadow-card hover:border-royal-blue/40"
      }`}
    >
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-lg font-bold text-deep-navy">{pkg.name}</h3>
            {pkg.subtitle && (
              <p className="mt-0.5 text-xs font-medium text-slate-grey">{pkg.subtitle}</p>
            )}
          </div>
          {pkg.is_recommended && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-metallic-gold/20 px-3 py-1 text-xs font-semibold text-deep-navy">
              <Star className="h-3.5 w-3.5 fill-metallic-gold text-metallic-gold" aria-hidden="true" />
              Recommended
            </span>
          )}
        </div>

        <div className="my-4 border-b border-slate-grey/15 pb-4">
          <p className="font-heading text-2xl font-bold text-royal-blue sm:text-3xl">
            {pkg.price_display}
          </p>
          {pkg.target_audience && (
            <p className="mt-2 text-xs leading-relaxed text-slate-grey">{pkg.target_audience}</p>
          )}
        </div>

        <ul className="space-y-2.5 text-sm text-deep-navy">
          {pkg.features.map((feat) => (
            <li key={feat.id} className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue"
                aria-hidden="true"
              />
              <span className="leading-snug">{feat.text}</span>
            </li>
          ))}
        </ul>

        {pkg.condition_note && (
          <p className="mt-4 rounded-xl bg-soft-white p-3 text-xs leading-relaxed text-slate-grey">
            {pkg.condition_note}
          </p>
        )}
      </div>

      <div className="mt-6 pt-4">
        <Button
          href={whatsappUrl}
          external
          variant={pkg.is_recommended ? "primary" : "outline"}
          className="w-full"
          aria-label={`${pkg.billing_cycle === "custom" ? "Request Quotation" : "Enquire About Package"} for ${pkg.name} via WhatsApp`}
        >
          {pkg.billing_cycle === "custom" ? "Request Quotation" : "Enquire About Package"}
        </Button>
      </div>
    </article>
  );
}
