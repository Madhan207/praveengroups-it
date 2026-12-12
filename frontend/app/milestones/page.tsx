import React from "react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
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
            subtitle="Documented company milestones managed via the Praveen Groups CMS."
          />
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
