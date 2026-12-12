import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, Cpu } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BusinessCard } from "@/components/ui/BusinessCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDivisionBySlug, getDivisions } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

const DIVISION_IMAGE_MAP: Record<string, string> = {
  "holding-corporate-it": "/images/divisions/holding-corporate-it.jpg",
  "e-commerce": "/images/divisions/e-commerce.jpg",
  service: "/images/divisions/service.jpg",
  trust: "/images/divisions/trust.jpg",
  "travels-transport": "/images/divisions/travels-transport.jpg",
};

interface DivisionPageProps {
  params: Promise<{ division: string }>;
}

export async function generateStaticParams() {
  const divisions = await getDivisions();
  return divisions.map((d) => ({ division: d.slug }));
}

export async function generateMetadata({ params }: DivisionPageProps) {
  const { division: slug } = await params;
  const division = await getDivisionBySlug(slug);
  if (!division) {
    return buildMetadata({
      title: "Division Not Found",
      description: "Requested division could not be found.",
      path: `/ecosystem/${slug}`,
    });
  }
  return buildMetadata({
    title: division.meta_title || `${division.name} | Praveen Groups`,
    description: division.meta_description || division.short_description,
    path: `/ecosystem/${division.slug}`,
    canonical: division.canonical_url || undefined,
  });
}

export default async function DivisionPage({ params }: DivisionPageProps) {
  const { division: slug } = await params;
  const division = await getDivisionBySlug(slug);
  if (!division) notFound();

  const isTrust = division.accent_style === "trust";
  const isTransport = division.accent_style === "transport";
  const heroVisual = division.hero_image || DIVISION_IMAGE_MAP[division.slug];
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ecosystem", path: "/ecosystem" },
    { name: division.name, path: `/ecosystem/${division.slug}` },
  ]);

  return (
    <>
      <section
        className={`relative overflow-hidden py-16 text-white sm:py-20 ${
          isTrust
            ? "bg-gradient-to-b from-deep-navy to-dark-blue"
            : "bg-deep-navy"
        }`}
      >
        {heroVisual && <PageHeroBackdrop imageSrc={heroVisual} alt={`${division.name} background`} />}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Ecosystem", href: "/ecosystem" },
              { label: division.name },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className={heroVisual ? "lg:col-span-7" : "lg:col-span-12"}>
              <SectionHeading
                as="h1"
                dark
                eyebrow={`Corporate Pillar 0${division.pillar_number}`}
                title={division.name}
                subtitle={division.tagline || division.short_description}
              />
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-soft-white/80">
                {division.overview || division.short_description}
              </p>

              {division.industry_focus.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {division.industry_focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-soft-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {heroVisual && (
              <div className="lg:col-span-5">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                  <Image
                    src={heroVisual}
                    alt={`${division.name} showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Core Functions (Holding Company) */}
      {division.core_functions.length > 0 && (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Centralized Functions"
              title="Group-Level Capabilities & Management"
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {division.core_functions.map((fn) => (
                <div
                  key={fn}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-grey/15 bg-soft-white px-4 py-3 text-sm font-semibold text-deep-navy"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-blue" aria-hidden="true" />
                  <span>{fn}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Operating Businesses / Trusts */}
      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={isTrust ? "Social Impact Organizations" : "Operating Entities"}
            title={
              isTrust
                ? "Trusts Under Praveen Groups"
                : `Businesses in ${division.name}`
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {division.businesses.map((biz) => (
              <BusinessCard
                key={biz.slug}
                business={biz}
                respectfulTrust={isTrust}
              />
            ))}
          </div>

          {isTrust && (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-metallic-gold/30 bg-white p-6 shadow-card">
              <div>
                <h3 className="font-heading text-xl font-bold text-deep-navy">
                  Partner With Our Trust Division
                </h3>
                <p className="mt-1 text-sm text-slate-grey">
                  We welcome collaboration with educational institutions, organisations,
                  businesses, volunteers, donors, and community groups.
                </p>
              </div>
              <Button href="/community" variant="primary">
                Collaborate With Us
              </Button>
            </div>
          )}

          {isTransport && (
            <Card className="mt-10 border-royal-blue/25 bg-white p-6">
              <div className="flex items-start gap-3">
                <Cpu className="mt-1 h-5 w-5 shrink-0 text-royal-blue" aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-lg font-bold text-deep-navy">
                    Planned digital capabilities
                  </h3>
                  <p className="mt-1 text-sm text-slate-grey">
                    Future logistics and transport technology roadmap for Praveen Transports:
                    Shipment Booking, Pickup Requests, Parcel Tracking, Delivery Status,
                    Customer Notifications, Delivery Management, Route Management, and
                    Transport Administration.
                  </p>
                </div>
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
