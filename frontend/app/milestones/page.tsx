import React from "react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/Timeline";
import { getTimelineEvents } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Company Milestones | Praveen Groups of Companies",
  description:
    "Explore the documented evolution of Praveen Groups of Companies from 2020 founding initiatives to 2026 corporate holding unification.",
  path: "/milestones",
});

export default async function MilestonesPage() {
  const events = await getTimelineEvents();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Milestones", path: "/milestones" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/milestones.jpg" alt="Praveen Groups growth journey highway sunrise" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Milestones" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Evolution & Roadmap"
            title="From A Business Journey To A Unified Corporate Group"
            subtitle="From regional initiatives in 2020 to multi-sector expansion in 2022 and formal corporate holding unification in 2026 — explore each documented phase of our growth."
          />
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="bg-soft-white/75 p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-deep-navy">
              Built Step By Step For Long-Term Stability
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-grey sm:text-base">
              Every phase of Praveen Groups reflects practical operational building before formal
              scale: establishing local customer trust first (2020), broadening into retail,
              e-commerce, lifestyle, and agricultural initiatives (2022), unifying governance and
              technology management under a central holding company (2026), and continuously
              strengthening digital capabilities across every division.
            </p>
          </Card>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Timeline events={events} />
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/about" variant="secondary">
              Read About Our Group
            </Button>
            <Button href="/ecosystem" variant="outline">
              Explore Five Divisions
            </Button>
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
