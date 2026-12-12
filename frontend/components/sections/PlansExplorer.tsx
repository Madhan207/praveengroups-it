"use client";

import React, { useState } from "react";
import { Check, LayoutGrid, Star, Table2 } from "lucide-react";

import { PricingCard } from "@/components/ui/PricingCard";
import { buildPlanWhatsAppUrl } from "@/lib/constants";
import type { PackageCategory } from "@/lib/types";

interface PlansExplorerProps {
  categories: PackageCategory[];
}

export function PlansExplorer({ categories }: PlansExplorerProps) {
  const corporateCategories = categories.filter((c) => c.group_type !== "event_service");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "compare">("cards");

  const visibleCategories =
    selectedSlug === "all"
      ? corporateCategories
      : corporateCategories.filter((c) => c.slug === selectedSlug);

  return (
    <div>
      {/* Filter & View Switcher */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-grey/15 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Package categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === "all"}
            onClick={() => setSelectedSlug("all")}
            className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
              selectedSlug === "all"
                ? "bg-deep-navy text-white"
                : "bg-soft-white text-deep-navy hover:bg-royal-blue/10"
            }`}
          >
            All Categories
          </button>
          {corporateCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedSlug === cat.slug}
              onClick={() => setSelectedSlug(cat.slug)}
              className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
                selectedSlug === cat.slug
                  ? "bg-deep-navy text-white"
                  : "bg-soft-white text-deep-navy hover:bg-royal-blue/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="inline-flex shrink-0 rounded-xl border border-slate-grey/20 bg-soft-white p-1">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            aria-pressed={viewMode === "cards"}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
              viewMode === "cards" ? "bg-white text-deep-navy shadow-sm" : "text-slate-grey"
            }`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => setViewMode("compare")}
            aria-pressed={viewMode === "compare"}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
              viewMode === "compare" ? "bg-white text-deep-navy shadow-sm" : "text-slate-grey"
            }`}
          >
            <Table2 className="h-4 w-4" aria-hidden="true" />
            Compare
          </button>
        </div>
      </div>

      {/* Category Lists */}
      <div className="mt-10 space-y-14">
        {visibleCategories.map((cat) => (
          <section key={cat.slug} id={cat.slug} aria-labelledby={`cat-${cat.slug}`}>
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-grey/15 pb-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  id={`cat-${cat.slug}`}
                  className="font-heading text-2xl font-bold text-deep-navy"
                >
                  {cat.name}
                </h2>
                {cat.description && (
                  <p className="mt-1 text-sm text-slate-grey">{cat.description}</p>
                )}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-royal-blue">
                {cat.packages.length} Packages
              </span>
            </div>

            {viewMode === "cards" ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cat.packages.map((pkg) => (
                  <PricingCard key={pkg.slug} pkg={pkg} categoryName={cat.name} />
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-grey/20 bg-white shadow-card">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-grey/15 bg-soft-white">
                      <th className="p-4 font-heading font-bold text-deep-navy">Package</th>
                      <th className="p-4 font-heading font-bold text-deep-navy">Price</th>
                      <th className="p-4 font-heading font-bold text-deep-navy">Scope / Audience</th>
                      <th className="p-4 font-heading font-bold text-deep-navy">Key Features</th>
                      <th className="p-4 font-heading font-bold text-deep-navy">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-grey/15">
                    {cat.packages.map((pkg) => (
                      <tr key={pkg.slug} className={pkg.is_recommended ? "bg-royal-blue/5" : ""}>
                        <td className="p-4 align-top font-heading font-bold text-deep-navy">
                          <div className="flex flex-wrap items-center gap-2">
                            <span>{pkg.name}</span>
                            {pkg.is_recommended && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-metallic-gold/25 px-2 py-0.5 text-[11px] font-semibold text-deep-navy">
                                <Star className="h-3 w-3 fill-metallic-gold text-metallic-gold" />
                                Recommended
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4 align-top font-heading font-bold text-royal-blue whitespace-nowrap">
                          {pkg.price_display}
                        </td>
                        <td className="p-4 align-top text-xs text-slate-grey">
                          {pkg.target_audience || pkg.subtitle || "Requirement-based scope"}
                        </td>
                        <td className="p-4 align-top">
                          <ul className="space-y-1 text-xs text-deep-navy">
                            {pkg.features.slice(0, 6).map((f) => (
                              <li key={f.id} className="flex items-start gap-1.5">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal-blue" />
                                <span>{f.text}</span>
                              </li>
                            ))}
                            {pkg.features.length > 6 && (
                              <li className="text-slate-grey">
                                +{pkg.features.length - 6} more deliverables
                              </li>
                            )}
                          </ul>
                        </td>
                        <td className="p-4 align-top">
                          <a
                            href={buildPlanWhatsAppUrl(pkg, cat.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Enquire about ${pkg.name} on WhatsApp`}
                            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-royal-blue px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-electric-blue whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue focus-visible:ring-offset-2"
                          >
                            Enquire
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {cat.pricing_notes.length > 0 && (
              <div className="mt-6 rounded-2xl border border-slate-grey/15 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-deep-navy">
                  Pricing Notes &amp; Conditions
                </p>
                <ul className="mt-2 grid gap-1.5 text-xs text-slate-grey sm:grid-cols-2">
                  {cat.pricing_notes.map((note) => (
                    <li key={note}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
