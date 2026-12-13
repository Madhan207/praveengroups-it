"use client";

import React, { useState } from "react";
import { CheckCircle2, HeartHandshake } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BusinessCard } from "@/components/ui/BusinessCard";
import { Button } from "@/components/ui/Button";
import { DivisionCard } from "@/components/ui/DivisionCard";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Division } from "@/lib/types";

interface EcosystemDirectoryProps {
  divisions: Division[];
}

export function EcosystemDirectory({ divisions }: EcosystemDirectoryProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const visibleDivisions =
    selectedSlug === "all"
      ? divisions
      : divisions.filter((div) => div.slug === selectedSlug);

  const handleSelectDivision = (slug: string) => {
    setSelectedSlug(slug);
    if (slug !== "all") {
      window.setTimeout(() => {
        document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop
          imageSrc="/images/divisions/e-commerce.jpg"
          alt="Praveen Groups business ecosystem"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Ecosystem" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Our Centralized Business Ecosystem"
            title="Five Corporate Pillars. One Unified Ecosystem."
            subtitle="Explore all five divisions and every operating business and trust right here on this single page. Select any division card below to filter or jump straight to its full business breakdown."
          />

          {/* 5 Division Cards (Filters & Scrolls In-Page — No Redirect) */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div, idx) => (
              <DivisionCard
                key={div.slug}
                division={div}
                index={idx}
                active={selectedSlug === div.slug}
                onSelect={() =>
                  handleSelectDivision(selectedSlug === div.slug ? "all" : div.slug)
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Single-Page Ecosystem Overview + Filter Tabs */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 rounded-2xl border border-slate-grey/15 bg-soft-white p-6 sm:p-8 lg:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                Central Governance
              </p>
              <h2 className="mt-1.5 font-heading text-lg font-bold text-deep-navy">
                Holding &amp; Corporate IT Core
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Provides shared technology platforms, digital marketing, UI/UX engineering,
                brand management, and strategic administration across every venture.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                Commercial Operations
              </p>
              <h2 className="mt-1.5 font-heading text-lg font-bold text-deep-navy">
                E-Commerce, Service &amp; Transport
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Connects retail commerce, construction supplies, electronics repair, events &amp;
                studio production, and logistics support into customer-centric delivery channels.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                Social Commitment
              </p>
              <h2 className="mt-1.5 font-heading text-lg font-bold text-deep-navy">
                Community &amp; Educational Trusts
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Dedicated non-commercial trust initiatives advancing education, youth skill
                development, rural support, and community welfare.
              </p>
            </div>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter divisions on this page"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "all"}
              onClick={() => setSelectedSlug("all")}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
                selectedSlug === "all"
                  ? "bg-deep-navy text-white"
                  : "border border-slate-grey/20 bg-soft-white text-deep-navy hover:border-royal-blue/50"
              }`}
            >
              Show All Divisions ({divisions.length})
            </button>
            {divisions.map((div) => (
              <button
                key={div.slug}
                type="button"
                role="tab"
                aria-selected={selectedSlug === div.slug}
                onClick={() => handleSelectDivision(div.slug)}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue ${
                  selectedSlug === div.slug
                    ? "bg-royal-blue text-white"
                    : "border border-slate-grey/20 bg-soft-white text-deep-navy hover:border-royal-blue/50"
                }`}
              >
                0{div.pillar_number}. {div.name.replace(" Division", "")}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Division & Business Breakdowns (All In-Page) */}
      <div className="bg-soft-white">
        {visibleDivisions.map((division, idx) => {
          const isTrust = division.accent_style === "trust";
          const isHolding = division.accent_style === "corporate";

          return (
            <section
              key={division.slug}
              id={division.slug}
              className={`scroll-mt-24 py-12 sm:py-16 ${
                idx % 2 === 1 ? "bg-white" : "bg-soft-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="border-b border-slate-grey/15 pb-6">
                  <SectionHeading
                    eyebrow={`Corporate Pillar 0${division.pillar_number}`}
                    title={division.name}
                    subtitle={division.overview || division.short_description}
                  />

                  {division.industry_focus.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {division.industry_focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-royal-blue/20 bg-royal-blue/5 px-3.5 py-1 text-xs font-semibold text-royal-blue"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {isHolding && division.core_functions.length > 0 && (
                  <div className="mt-8 rounded-2xl border border-slate-grey/15 bg-white p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                      Centralized Functions &amp; Capabilities
                    </p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {division.core_functions.map((fn) => (
                        <div
                          key={fn}
                          className="flex items-center gap-2 rounded-xl bg-soft-white px-3.5 py-2.5 text-xs font-semibold text-deep-navy sm:text-sm"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-royal-blue"
                            aria-hidden="true"
                          />
                          <span>{fn}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {division.businesses.map((biz) => (
                    <BusinessCard key={biz.slug} business={biz} respectfulTrust={isTrust} />
                  ))}
                </div>

                {isTrust && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-metallic-gold/35 bg-white p-6 shadow-card">
                    <div className="flex items-start gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-metallic-gold/20 text-deep-navy">
                        <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-deep-navy">
                          Partner With Our Trust Division
                        </h3>
                        <p className="mt-1 text-sm text-slate-grey">
                          Educational institutions, organisations, businesses, volunteers, and
                          community groups can collaborate with us directly.
                        </p>
                      </div>
                    </div>
                    <Button href="/community" variant="secondary">
                      Open Community Collaboration
                    </Button>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
