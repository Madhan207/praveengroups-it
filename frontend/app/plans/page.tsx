import React from "react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PlansExplorer } from "@/components/sections/PlansExplorer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPackageCategories } from "@/lib/api";
import { PRICING_FACTORS, THIRD_PARTY_COSTS } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Plans & Solutions | Praveen Groups of Companies",
  description:
    "Explore transparent digital marketing, website, mobile app, graphic design, UI/UX, and combined enterprise digital transformation packages from Praveen Groups.",
  path: "/plans",
});

export default async function PlansPage() {
  const categories = await getPackageCategories();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Plans & Solutions", path: "/plans" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/corporate-functions.jpg" alt="Plans and digital solutions" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Plans & Solutions" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Plans & Solutions"
            title="Transparent Pricing. Clear Scope. Professional Delivery."
            subtitle="Our pricing follows a requirement-based model governed by an approved quotation, scope of work, or service agreement."
          />
        </div>
      </section>

      <section className="bg-soft-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <PlansExplorer categories={categories} />
        </div>
      </section>

      {/* Pricing Policy, Factors & Third-Party Costs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Important Pricing Policy"
            title="Clear Scope. Clear Expectations."
            subtitle="Final project pricing depends on your specific requirements, requested features, and functional scope."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Card className="p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                Requirement-Based Pricing Factors
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {PRICING_FACTORS.map((factor) => (
                  <span
                    key={factor}
                    className="rounded-lg border border-slate-grey/15 bg-soft-white px-3 py-1.5 text-xs font-medium text-deep-navy"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                Third-Party Costs &amp; Terms
              </h2>
              <p className="mt-2 text-sm text-slate-grey">
                The following external items may be charged separately as specified in your
                project quotation:
              </p>
              <ul className="mt-4 grid gap-2 text-xs font-medium text-deep-navy sm:grid-cols-2">
                {THIRD_PARTY_COSTS.map((cost) => (
                  <li key={cost}>• {cost}</li>
                ))}
              </ul>
              <div className="mt-5 space-y-2 border-t border-slate-grey/15 pt-4 text-xs leading-relaxed text-slate-grey">
                <p>
                  <strong>Milestones:</strong> Project Confirmation → Design → Development →
                  Testing → Launch (Advance → Development → Review/Testing → Final Pay →
                  Deployment).
                </p>
                <p>
                  <strong>Taxes:</strong> Applicable taxes, including GST where applicable,
                  may be charged separately on the final invoice.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Custom Quotation Form */}
      <section id="custom-quotation" className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Card className="p-6 sm:p-10">
            <SectionHeading
              eyebrow="Custom Work"
              title="Request a Custom Quotation"
              subtitle="Have custom enterprise requirements, multi-vendor marketplace needs, or combined digital transformation goals? Share your brief below."
            />
            <div className="mt-8">
              <EnquiryForm
                defaultType="custom_quote"
                prefilledService="combined-enterprise-solutions"
                submitLabel="Request Custom Quotation"
              />
            </div>
          </Card>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
