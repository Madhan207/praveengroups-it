"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Globe } from "lucide-react";

import type { Division } from "@/lib/types";

interface EcosystemPreviewProps {
  divisions: Division[];
}

export function EcosystemPreview({ divisions }: EcosystemPreviewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(divisions[0]?.slug || "");
  const activeDivision = divisions.find((d) => d.slug === selectedSlug) || divisions[0];

  if (!divisions.length) return null;

  return (
    <div className="mt-12 rounded-3xl border border-slate-grey/15 bg-soft-white p-6 sm:p-8">
      {/* Headquarters hub */}
      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-royal-blue/25 bg-white px-5 py-2.5 text-sm font-semibold text-deep-navy shadow-sm">
          <Building2 className="h-4 w-4 text-royal-blue" aria-hidden="true" />
          <span>Corporate Headquarters — Kattipalayam, Namakkal District</span>
        </div>
        <div className="h-6 w-0.5 bg-royal-blue/30" aria-hidden="true" />
      </div>

      {/* 5 Division Selector Nodes */}
      <div
        role="tablist"
        aria-label="Business divisions network"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        {divisions.map((div) => {
          const isSelected = div.slug === activeDivision?.slug;
          return (
            <button
              key={div.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedSlug(div.slug)}
              className={`flex min-h-[68px] flex-col justify-between rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
                isSelected
                  ? "border-royal-blue bg-deep-navy text-white shadow-card"
                  : "border-slate-grey/15 bg-white text-deep-navy hover:border-royal-blue/40"
              }`}
            >
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isSelected ? "text-metallic-gold" : "text-royal-blue"
                }`}
              >
                Pillar 0{div.pillar_number}
              </span>
              <span className="mt-1 font-heading text-sm font-bold leading-snug">
                {div.name.replace(" Division", "")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Connected Operating Entities for Active Division */}
      {activeDivision && (
        <div
          role="tabpanel"
          className="mt-6 rounded-2xl border border-slate-grey/15 bg-white p-6 shadow-card"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-grey/15 pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold text-deep-navy">
                {activeDivision.name}
              </h3>
              <p className="mt-1 text-sm text-slate-grey">{activeDivision.short_description}</p>
            </div>
            <Link
              href={`/ecosystem/${activeDivision.slug}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-royal-blue/10 px-4 py-2 text-sm font-semibold text-royal-blue hover:bg-royal-blue hover:text-white"
            >
              View Division
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeDivision.businesses.map((biz) => (
              <Link
                key={biz.slug}
                href={`/ecosystem/${activeDivision.slug}#${biz.slug}-details`}
                className="group rounded-xl border border-slate-grey/15 bg-soft-white/60 p-4 transition-all hover:border-royal-blue/40 hover:bg-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading text-base font-bold text-deep-navy group-hover:text-royal-blue">
                    {biz.name}
                  </h4>
                  {biz.website_url && (
                    <Globe className="h-4 w-4 text-royal-blue" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-grey">
                  {biz.short_description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
