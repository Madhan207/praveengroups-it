import React from "react";
import { Briefcase, MapPin } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getJobs } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers | Praveen Groups of Companies",
  description: "Explore published career openings across Praveen Groups of Companies.",
  path: "/careers",
});

export default async function CareersPage() {
  const jobs = await getJobs();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/corporate-functions-studio.jpg" alt="Careers at Praveen Groups" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Careers" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Join Our Team"
            title="Careers at Praveen Groups"
            subtitle="Opportunities across corporate technology, digital marketing, e-commerce, service operations, and logistics."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {jobs.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {jobs.map((job) => (
                <Card key={job.id} className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-royal-blue/10 px-3 py-1 text-xs font-semibold text-royal-blue">
                      {job.department}
                    </span>
                    <span className="text-xs font-medium text-slate-grey">
                      {job.employment_type}
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-xl font-bold text-deep-navy">
                    {job.title}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-grey">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{job.location}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                    {job.description}
                  </p>
                  <div className="mt-5">
                    <Button
                      href={`/contact?service=${encodeURIComponent(`career-${job.slug}`)}`}
                      variant="primary"
                      size="sm"
                    >
                      Apply / Enquire
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mx-auto max-w-2xl p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                <Briefcase className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                No Published Openings Right Now
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                There are currently no active job postings listed. When positions open
                across our divisions, they are published directly here from our CMS.
              </p>
              <div className="mt-6">
                <Button href="/contact" variant="outline">
                  Send General Career Enquiry
                </Button>
              </div>
            </Card>
          )}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
