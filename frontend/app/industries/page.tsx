import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDivisions } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries | Praveen Groups of Companies",
  description:
    "Industries covered by the five divisions of Praveen Groups of Companies across corporate IT, e-commerce, services, trusts, and transport.",
  path: "/industries",
});

export default async function IndustriesPage() {
  const divisions = await getDivisions();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/divisions/travels-transport.jpg" alt="Industries served" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Industries" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Sector Footprint"
            title="Industries Covered By Our Five Divisions"
            subtitle="Praveen Groups connects operations across digital technology, e-commerce, retail, electronics, construction, agriculture, events, media, logistics, education, and social welfare."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {divisions.map((div) => (
              <Card key={div.slug} className="p-6 sm:p-8">
                <span className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                  Pillar 0{div.pillar_number}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-deep-navy">
                  {div.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                  {div.short_description}
                </p>

                {div.industry_focus.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {div.industry_focus.map((sector) => (
                      <span
                        key={sector}
                        className="rounded-lg border border-slate-grey/15 bg-soft-white px-3 py-1.5 text-xs font-semibold text-deep-navy"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-6 border-t border-slate-grey/15 pt-4">
                  <Link
                    href={`/ecosystem/${div.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-blue hover:text-electric-blue"
                  >
                    Explore Division Businesses
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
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
