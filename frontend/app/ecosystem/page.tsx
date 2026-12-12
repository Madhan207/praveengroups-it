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

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div, idx) => (
              <DivisionCard key={div.slug} division={div} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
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
