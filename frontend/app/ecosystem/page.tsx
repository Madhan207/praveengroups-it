import React from "react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BusinessCard } from "@/components/ui/BusinessCard";
import { DivisionCard } from "@/components/ui/DivisionCard";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBusinesses, getDivisions } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Business Ecosystem | Praveen Groups of Companies",
  description:
    "Explore the five corporate pillars and operating businesses of Praveen Groups of Companies across Holding & IT, E-Commerce, Service, Trust, and Travels & Transport.",
  path: "/ecosystem",
});

export default async function EcosystemPage() {
  const [divisions, businesses] = await Promise.all([
    getDivisions(),
    getBusinesses(),
  ]);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ecosystem", path: "/ecosystem" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/divisions/e-commerce.jpg" alt="Praveen Groups business ecosystem" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Ecosystem" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Our Centralized Business Ecosystem"
            title="Five Corporate Pillars. Connected Businesses."
            subtitle="Praveen Groups operates through five specialized corporate divisions unified by centralized governance, branding, and corporate IT infrastructure."
          />

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#pillars"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              Browse Five Divisions
            </a>
            <a
              href="#directory"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-metallic-gold/50 bg-metallic-gold/20 px-4 py-2 text-xs font-semibold text-metallic-gold transition-colors hover:bg-metallic-gold/30"
            >
              Jump to Full Group Directory ({businesses.length})
            </a>
          </div>

          <div id="pillars" className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div, idx) => (
              <DivisionCard key={div.slug} division={div} index={idx} />
            ))}
          </div>
        </div>
      </section>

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
        </div>
      </section>

      <section id="directory" className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Group Directory"
            title="All Operating Businesses & Trusts"
            subtitle="Select any business or trust below to view its focus areas, services, and official links."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.map((biz) => (
              <BusinessCard
                key={biz.slug}
                business={biz}
                respectfulTrust={biz.division_slug === "trust"}
              />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
