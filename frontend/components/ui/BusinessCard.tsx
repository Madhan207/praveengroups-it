import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";

import type { BusinessSummary } from "@/lib/types";

interface BusinessCardProps {
  business: BusinessSummary;
  respectfulTrust?: boolean;
}

export function BusinessCard({ business, respectfulTrust = false }: BusinessCardProps) {
  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 ${
        respectfulTrust
          ? "border-metallic-gold/30 bg-soft-white text-deep-navy shadow-card hover:border-metallic-gold/60"
          : "border-slate-grey/15 bg-white text-deep-navy shadow-card hover:border-royal-blue/35 hover:shadow-card-hover"
      }`}
    >
      <div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <span className="inline-flex rounded-lg bg-royal-blue/10 px-2.5 py-1 text-xs font-semibold text-royal-blue">
            {business.division_name}
          </span>
          {business.website_url && (
            <a
              href={business.website_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${business.name} official website`}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-slate-grey transition-colors hover:bg-soft-white hover:text-royal-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
            >
              <Globe className="h-4 w-4" />
            </a>
          )}
        </div>

        <h3 className="font-heading text-xl font-bold text-deep-navy">
          <Link
            href={`/businesses/${business.slug}`}
            className="hover:text-royal-blue focus-visible:outline-none focus-visible:underline"
          >
            {business.name}
          </Link>
        </h3>

        {business.subtitle && (
          <p className="mt-1 text-xs font-medium text-royal-blue">{business.subtitle}</p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-slate-grey">
          {business.short_description}
        </p>

        {business.focus_areas.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Focus areas">
            {business.focus_areas.slice(0, 5).map((area) => (
              <li
                key={area}
                className="rounded-md border border-slate-grey/15 bg-soft-white px-2.5 py-1 text-xs font-medium text-deep-navy"
              >
                {area}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-grey/15 pt-4">
        <Link
          href={`/businesses/${business.slug}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-royal-blue hover:text-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
        >
          View Profile
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {business.website_url && (
          <a
            href={business.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-slate-grey hover:text-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
          >
            Official Site
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
