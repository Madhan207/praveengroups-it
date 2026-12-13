import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { DivisionCard } from "@/components/ui/DivisionCard";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDivisions } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Business Ecosystem | Praveen Groups of Companies",
  description:
    "Explore the five business divisions and 13 operating entities of Praveen Groups of Companies across Holding & IT, E-Commerce, Service, Trust, and Travels & Transport.",
  path: "/ecosystem",
});

export default async function EcosystemPage() {
  const divisions = await getDivisions();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ecosystem", path: "/ecosystem" },
  ]);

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
            title="Five Corporate Pillars. Dedicated Business Categories."
            subtitle="Select any corporate division card below to open its full category page explaining every operating business, service offering, and capability."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div, idx) => (
              <DivisionCard
                key={div.slug}
                division={div}
                index={idx}
                href={`/ecosystem/${div.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3-Card Holding Structure Overview */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="How Our Group Connects"
            title="Centralized Governance Across Multi-Sector Operations"
            subtitle="Praveen Groups connects commercial operations, technical service, logistics, and community trust initiatives through centralized corporate management."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card className="bg-soft-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                Central Governance
              </p>
              <h2 className="mt-2 font-heading text-lg font-bold text-deep-navy">
                Holding &amp; Corporate IT Core
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Provides shared technology platforms, digital marketing, UI/UX engineering,
                brand management, and strategic administration across every venture.
              </p>
            </Card>
            <Card className="bg-soft-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                Commercial Operations
              </p>
              <h2 className="mt-2 font-heading text-lg font-bold text-deep-navy">
                E-Commerce, Service &amp; Transport
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Connects retail commerce, construction supplies, electronics repair, events &amp;
                studio production, and logistics support into customer-centric delivery channels.
              </p>
            </Card>
            <Card className="bg-soft-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                Social Commitment
              </p>
              <h2 className="mt-2 font-heading text-lg font-bold text-deep-navy">
                Community &amp; Educational Trusts
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Dedicated non-commercial trust initiatives advancing education, youth skill
                development, rural support, and community welfare.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Connected Directory Linking Each Category Page & Business */}
      <section className="bg-soft-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Direct Category Links"
            title="Explore Every Business Category"
            subtitle="Open a category page or jump directly to any business unit inside its division."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div) => (
              <Card key={div.slug} className="flex flex-col justify-between p-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-royal-blue">
                    Pillar 0{div.pillar_number}
                  </span>
                  <h2 className="mt-1.5 font-heading text-xl font-bold text-deep-navy">
                    <Link href={`/ecosystem/${div.slug}`} className="hover:text-royal-blue">
                      {div.name}
                    </Link>
                  </h2>
                  <ul className="mt-4 space-y-2 border-t border-slate-grey/15 pt-4 text-sm">
                    {div.businesses.map((biz) => (
                      <li key={biz.slug}>
                        <Link
                          href={`/ecosystem/${div.slug}#${biz.slug}-details`}
                          className="inline-flex items-center gap-1.5 font-medium text-deep-navy hover:text-royal-blue"
                        >
                          <ArrowRight className="h-3.5 w-3.5 text-royal-blue" aria-hidden="true" />
                          <span>{biz.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-grey/15 pt-4">
                  <Link
                    href={`/ecosystem/${div.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal-blue hover:text-electric-blue"
                  >
                    <span>Open {div.name.replace(" Division", "")} Page</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
