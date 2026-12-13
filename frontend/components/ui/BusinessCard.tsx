import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Cpu, ExternalLink, Globe, Phone } from "lucide-react";

import type { BusinessSummary } from "@/lib/types";

const BUSINESS_IMAGE_MAP: Record<string, string> = {
  "praveen-groups-of-companies": "/images/businesses/praveen-groups-of-companies.jpg",
  praveenmart: "/images/businesses/praveenmart.jpg",
  "praveen-lifestyles": "/images/businesses/praveen-lifestyles.jpg",
  "praveen-electro-world": "/images/businesses/praveen-electro-world.jpg",
  "praveen-global-enterprises": "/images/businesses/praveen-global-enterprises.jpg",
  "praveen-spiritual-stores": "/images/businesses/praveen-spiritual-stores.jpg",
  "namma-mannu": "/images/businesses/namma-mannu.jpg",
  "praveen-electronics": "/images/businesses/praveen-electronics.jpg",
  "praveen-events": "/images/businesses/praveen-events.jpg",
  "praveen-studios-entertainment": "/images/businesses/praveen-studios-entertainment.jpg",
  "praveen-welfare-trust": "/images/businesses/praveen-welfare-trust.jpg",
  "praveen-educational-trust": "/images/businesses/praveen-educational-trust.jpg",
  "praveen-transports": "/images/businesses/praveen-transports.jpg",
};

const DIVISION_FALLBACK_IMAGE: Record<string, string> = {
  "holding-corporate-it": "/images/divisions/holding-corporate-it.jpg",
  "e-commerce": "/images/divisions/e-commerce.jpg",
  service: "/images/divisions/service.jpg",
  trust: "/images/divisions/trust.jpg",
  "travels-transport": "/images/divisions/travels-transport.jpg",
};

interface BusinessCardProps {
  business: BusinessSummary;
  respectfulTrust?: boolean;
}

export function BusinessCard({ business, respectfulTrust = false }: BusinessCardProps) {
  const imageSrc =
    business.cover_image ||
    BUSINESS_IMAGE_MAP[business.slug] ||
    DIVISION_FALLBACK_IMAGE[business.division_slug] ||
    "/images/divisions/holding-corporate-it.jpg";

  const description = business.full_description || business.short_description;
  const capabilities = business.planned_digital_capabilities ?? [];
  const supportPhones = business.support_phones ?? [];

  return (
    <article
      id={business.slug}
      className={`group flex h-full scroll-mt-24 flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 ${
        respectfulTrust
          ? "border-metallic-gold/35 bg-soft-white text-deep-navy shadow-card hover:border-metallic-gold/70"
          : "border-slate-grey/15 bg-white text-deep-navy shadow-card hover:border-royal-blue/40 hover:shadow-card-hover"
      }`}
    >
      <div>
        {/* Bespoke AI Business Visual Header */}
        <div className="relative h-48 w-full overflow-hidden border-b border-slate-grey/15 bg-deep-navy">
          <Image
            src={imageSrc}
            alt={`${business.name} — ${business.division_name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/20 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
            <span className="inline-flex rounded-lg border border-white/20 bg-deep-navy/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              {business.division_name.replace(" Division", "")}
            </span>
            {business.website_url && (
              <a
                href={business.website_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${business.name} official website`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-deep-navy/80 text-white backdrop-blur-md transition-colors hover:border-electric-blue hover:bg-royal-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Full In-Card Content (No Page Redirect) */}
        <div className="p-6">
          <h3 className="font-heading text-xl font-bold text-deep-navy">{business.name}</h3>

          {business.subtitle && (
            <p className="mt-1 text-xs font-semibold text-royal-blue">{business.subtitle}</p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-slate-grey">{description}</p>

          {business.focus_areas.length > 0 && (
            <div className="mt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-deep-navy/70">
                Focus Areas
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Focus areas">
                {business.focus_areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-md border border-slate-grey/15 bg-soft-white px-2.5 py-1 text-xs font-medium text-deep-navy"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {business.services_offered.length > 0 && (
            <div className="mt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-deep-navy/70">
                Services &amp; Offerings
              </p>
              <ul className="mt-2 grid gap-1.5 text-xs text-deep-navy sm:grid-cols-2">
                {business.services_offered.map((srv) => (
                  <li key={srv} className="flex items-start gap-1.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-blue"
                      aria-hidden="true"
                    />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {capabilities.length > 0 && (
            <div className="mt-4 rounded-xl border border-royal-blue/20 bg-soft-white p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-royal-blue">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                Planned digital capabilities
              </p>
              <ul className="mt-2 grid gap-1 text-xs font-medium text-deep-navy sm:grid-cols-2">
                {capabilities.map((cap) => (
                  <li key={cap}>• {cap}</li>
                ))}
              </ul>
            </div>
          )}

          {supportPhones.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-grey/15 pt-3">
              {supportPhones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-grey/15 bg-soft-white px-2.5 py-1 text-xs font-semibold text-deep-navy hover:border-royal-blue/40 hover:text-royal-blue"
                >
                  <Phone className="h-3 w-3 text-royal-blue" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Direct Action Links (Official Site / Enquiry — zero profile subpage redirect) */}
      <div className="mx-6 mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-grey/15 pt-4">
        <Link
          href={
            respectfulTrust
              ? "/community#collaboration-form"
              : `/contact?service=${encodeURIComponent(business.slug)}`
          }
          className="inline-flex min-h-[40px] items-center rounded-xl bg-royal-blue/10 px-3.5 py-2 text-xs font-semibold text-royal-blue transition-colors hover:bg-royal-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
        >
          {respectfulTrust ? "Collaborate With Trust" : `Enquire About ${business.name}`}
        </Link>

        {business.website_url && (
          <a
            href={business.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-slate-grey hover:text-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
          >
            Official Website
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
