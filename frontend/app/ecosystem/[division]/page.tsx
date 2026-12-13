import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  HeartHandshake,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BUSINESS_IMAGE_MAP, BusinessCard } from "@/components/ui/BusinessCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDivisionBySlug, getDivisions } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import type { Division } from "@/lib/types";

const DIVISION_IMAGE_MAP: Record<string, string> = {
  "holding-corporate-it": "/images/divisions/holding-corporate-it.jpg",
  "e-commerce": "/images/divisions/e-commerce.jpg",
  service: "/images/divisions/service.jpg",
  trust: "/images/divisions/trust.jpg",
  "travels-transport": "/images/divisions/travels-transport.jpg",
};

interface SupplementaryCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  tags: string[];
  actionLabel: string;
  actionHref: string;
}

function getSupplementaryCards(division: Division): SupplementaryCard[] {
  if (division.slug === "holding-corporate-it") {
    return [
      {
        id: "corporate-governance",
        badge: "Corporate Management",
        title: "Centralized Management & Strategy",
        subtitle: "Group Governance, Branding & Development",
        description:
          "Coordinates strategic planning, brand architecture, administration, and business development across every operating division from our Namakkal headquarters.",
        imageSrc: "/images/divisions/holding-corporate-it.jpg",
        tags: ["Corporate Strategy", "Brand Management", "Administration"],
        actionLabel: "Full Functions Below",
        actionHref: "#centralized-functions",
      },
      {
        id: "corporate-it-hub",
        badge: "Corporate IT Hub",
        title: "Digital & Technology Management",
        subtitle: "Web, Mobile Apps, Marketing & Automation",
        description:
          "Builds websites, mobile apps, UI/UX interfaces, SEO campaigns, process workflows, and data analytics platforms for group units and business clients.",
        imageSrc: "/images/heroes/corporate-functions-studio.jpg",
        tags: ["Digital Marketing", "Web & App Dev", "Automation"],
        actionLabel: "Explore Tech Services",
        actionHref: "/corporate-functions/digital-marketing",
      },
    ];
  }

  if (division.slug === "trust") {
    return [
      {
        id: "trust-collaboration",
        badge: "Community Partnerships",
        title: "Partner With Our Trust Initiatives",
        subtitle: "Schools, Volunteers, Donors & Organizations",
        description:
          "Collaborate with Praveen Welfare Trust and Praveen Educational Trust on community welfare, rural education, career guidance, and youth skill development.",
        imageSrc: "/images/divisions/trust.jpg",
        tags: ["Institutions", "Volunteers", "Community Groups"],
        actionLabel: "Open Collaboration Form",
        actionHref: "/community#collaboration-form",
      },
    ];
  }

  if (division.slug === "travels-transport") {
    return [
      {
        id: "freight-parcel-rentals",
        badge: "Core Operations",
        title: "Parcel, Courier & Rental Services",
        subtitle: "Reliable Regional & Commercial Logistics",
        description:
          "Supports parcel delivery, cargo transport, vehicle rentals, courier coordination, and dependable shipment handling for individuals and businesses.",
        imageSrc: "/images/divisions/travels-transport.jpg",
        tags: ["Parcel Delivery", "Logistics", "Rentals"],
        actionLabel: "See Full Capabilities",
        actionHref: "#praveen-transports-details",
      },
      {
        id: "planned-digital-logistics-card",
        badge: "Technology Roadmap",
        title: "Planned Digital Logistics Platform",
        subtitle: "Future-Ready Tracking & Dispatch",
        description:
          "Planned digital capabilities covering online shipment booking, pickup requests, live parcel tracking, delivery alerts, and transport route management.",
        imageSrc: "/images/heroes/milestones.jpg",
        tags: ["Shipment Booking", "Parcel Tracking", "Route Management"],
        actionLabel: "View Planned Roadmap",
        actionHref: "#planned-digital-logistics",
      },
    ];
  }

  return [];
}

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
  const [division, allDivisions] = await Promise.all([
    getDivisionBySlug(slug),
    getDivisions(),
  ]);
  if (!division) notFound();

  const isTrust = division.accent_style === "trust";
  const heroVisual = division.hero_image || DIVISION_IMAGE_MAP[division.slug];
  const supplementaryCards = getSupplementaryCards(division);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ecosystem", path: "/ecosystem" },
    { name: division.name, path: `/ecosystem/${division.slug}` },
  ]);

  return (
    <>
      {/* Division Hero + Connected Category Switcher */}
      <section
        className={`relative overflow-hidden py-16 text-white sm:py-20 ${
          isTrust ? "bg-gradient-to-b from-deep-navy to-dark-blue" : "bg-deep-navy"
        }`}
      >
        {heroVisual && (
          <PageHeroBackdrop imageSrc={heroVisual} alt={`${division.name} background`} />
        )}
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
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-soft-white/85">
                {division.overview || division.short_description}
              </p>

              {division.industry_focus.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {division.industry_focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-soft-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href={isTrust ? "/community" : `/contact?service=${encodeURIComponent(division.slug)}`}
                  variant="gold"
                >
                  {isTrust ? "Collaborate With Trust Division" : "Enquire About Division"}
                </Button>
                <Button href="/ecosystem" variant="outlineLight">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All 5 Divisions
                </Button>
              </div>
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

          {/* Connected Division Switcher Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/15 pt-6">
            <Link
              href="/ecosystem"
              className="min-h-[38px] rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-soft-white/90 transition-colors hover:bg-white/15 hover:text-white"
            >
              Ecosystem Hub
            </Link>
            {allDivisions.map((item) => (
              <Link
                key={item.slug}
                href={`/ecosystem/${item.slug}`}
                className={`min-h-[38px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  item.slug === division.slug
                    ? "bg-electric-blue text-white shadow-sm"
                    : "border border-white/15 bg-white/5 text-soft-white/80 hover:bg-white/15 hover:text-white"
                }`}
              >
                0{item.pillar_number}. {item.name.replace(" Division", "")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Short Visual Overview Cards (Minimum 3 Cards on Every Category Page) */}
      <section className="bg-soft-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={isTrust ? "Trust Entities & Partnerships" : "Category Snapshot"}
            title={
              isTrust
                ? "Organizations & Collaboration Pillars"
                : `Businesses & Pillars in ${division.name}`
            }
            subtitle="Quick overview cards below — scroll down for complete descriptions, offerings, and official links for each entity."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {division.businesses.map((biz) => (
              <BusinessCard
                key={biz.slug}
                business={biz}
                respectfulTrust={isTrust}
                detailsAnchor={`#${biz.slug}-details`}
              />
            ))}

            {supplementaryCards.map((card) => (
              <article
                key={card.id}
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-1 ${
                  isTrust
                    ? "border-metallic-gold/35 bg-soft-white text-deep-navy shadow-card hover:border-metallic-gold/70"
                    : "border-slate-grey/15 bg-white text-deep-navy shadow-card hover:border-royal-blue/40 hover:shadow-card-hover"
                }`}
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden border-b border-slate-grey/15 bg-deep-navy">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-4 bottom-3">
                      <span className="inline-flex rounded-lg border border-white/20 bg-deep-navy/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        {card.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-heading text-lg font-bold text-deep-navy">{card.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-royal-blue">{card.subtitle}</p>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-grey">
                      {card.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-slate-grey/15 bg-soft-white px-2.5 py-1 text-[11px] font-medium text-deep-navy"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mx-5 mb-5 border-t border-slate-grey/15 pt-4 sm:mx-6 sm:mb-6">
                  {card.actionHref.startsWith("#") ? (
                    <a
                      href={card.actionHref}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-royal-blue hover:text-electric-blue"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={card.actionHref}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-royal-blue hover:text-electric-blue"
                    >
                      <span>{card.actionLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete In-Page Explanation of Every Business in This Category */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Complete Business Profiles"
            title={`Inside ${division.name}`}
            subtitle="Detailed scope, focus areas, services offered, support channels, and official links for every unit in this division."
          />

          <div className="mt-10 space-y-8">
            {division.businesses.map((biz) => {
              const bizImage =
                biz.cover_image ||
                BUSINESS_IMAGE_MAP[biz.slug] ||
                heroVisual ||
                "/images/divisions/holding-corporate-it.jpg";
              const fullDesc = biz.full_description || biz.short_description;
              const capabilities = biz.planned_digital_capabilities ?? [];
              const supportPhones = biz.support_phones ?? [];

              return (
                <Card
                  key={biz.slug}
                  id={`${biz.slug}-details`}
                  className={`scroll-mt-24 overflow-hidden p-0 ${
                    isTrust ? "border-metallic-gold/35 bg-soft-white/50" : "bg-white"
                  }`}
                >
                  <div className="grid lg:grid-cols-12">
                    <div className="relative min-h-[240px] bg-deep-navy lg:col-span-4 lg:min-h-full">
                      <Image
                        src={bizImage}
                        alt={biz.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-flex rounded-lg border border-white/25 bg-deep-navy/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                          {division.name}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 lg:col-span-8">
                      <div className="flex flex-col justify-between gap-4 border-b border-slate-grey/15 pb-5 sm:flex-row sm:items-start">
                        <div>
                          <h2 className="font-heading text-2xl font-bold text-deep-navy">
                            {biz.name}
                          </h2>
                          {biz.subtitle && (
                            <p className="mt-1 text-sm font-semibold text-royal-blue">
                              {biz.subtitle}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          <Button
                            href={
                              isTrust
                                ? "/community#collaboration-form"
                                : `/contact?service=${encodeURIComponent(biz.slug)}`
                            }
                            variant="primary"
                            size="sm"
                          >
                            {isTrust ? "Collaborate" : `Enquire`}
                          </Button>
                          {biz.website_url && (
                            <Button href={biz.website_url} external variant="outline" size="sm">
                              Official Site
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                          )}
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-relaxed text-slate-grey sm:text-base">
                        {fullDesc}
                      </p>

                      <div className="mt-6 grid gap-6 md:grid-cols-2">
                        {biz.focus_areas.length > 0 && (
                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-deep-navy">
                              Focus Areas
                            </h3>
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {biz.focus_areas.map((area) => (
                                <li
                                  key={area}
                                  className="rounded-lg border border-slate-grey/15 bg-soft-white px-3 py-1.5 text-xs font-medium text-deep-navy"
                                >
                                  {area}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {biz.services_offered.length > 0 && (
                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-deep-navy">
                              Services &amp; Offerings
                            </h3>
                            <ul className="mt-3 space-y-2 text-xs font-medium text-deep-navy sm:text-sm">
                              {biz.services_offered.map((srv) => (
                                <li key={srv} className="flex items-start gap-2">
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue"
                                    aria-hidden="true"
                                  />
                                  <span>{srv}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {capabilities.length > 0 && (
                        <div
                          id="planned-digital-logistics"
                          className="mt-6 scroll-mt-24 rounded-2xl border border-royal-blue/25 bg-soft-white p-5"
                        >
                          <div className="flex items-center gap-2">
                            <Cpu className="h-4 w-4 text-royal-blue" aria-hidden="true" />
                            <h3 className="font-heading text-base font-bold text-deep-navy">
                              Planned digital capabilities
                            </h3>
                          </div>
                          <ul className="mt-3 grid gap-2 text-xs font-semibold text-deep-navy sm:grid-cols-2 lg:grid-cols-4">
                            {capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="rounded-lg border border-slate-grey/15 bg-white px-3 py-2"
                              >
                                {cap}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {(supportPhones.length > 0 || biz.support_hours || biz.facebook_url || biz.instagram_url) && (
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-grey/15 pt-4 text-xs text-slate-grey">
                          <div className="flex flex-wrap items-center gap-4">
                            {supportPhones.map((phone) => (
                              <a
                                key={phone}
                                href={`tel:${phone.replace(/\s+/g, "")}`}
                                className="inline-flex items-center gap-1.5 font-semibold text-deep-navy hover:text-royal-blue"
                              >
                                <Phone className="h-3.5 w-3.5 text-royal-blue" aria-hidden="true" />
                                {phone}
                              </a>
                            ))}
                            {biz.support_hours && (
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-royal-blue" aria-hidden="true" />
                                {biz.support_hours}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            {biz.facebook_url && (
                              <a
                                href={biz.facebook_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-royal-blue hover:underline"
                              >
                                Facebook ↗
                              </a>
                            )}
                            {biz.instagram_url && (
                              <a
                                href={biz.instagram_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-royal-blue hover:underline"
                              >
                                Instagram ↗
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Centralized Functions (when present on Holding Company) */}
      {division.core_functions.length > 0 && (
        <section id="centralized-functions" className="scroll-mt-24 bg-soft-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Centralized Functions"
              title="Group-Level Capabilities & Management"
              subtitle="Core management, brand governance, and IT services supporting all operating divisions and external business clients."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {division.core_functions.map((fn) => (
                <div
                  key={fn}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-grey/15 bg-white px-4 py-3 text-sm font-semibold text-deep-navy shadow-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-blue" aria-hidden="true" />
                  <span>{fn}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3-Card Division Operating Standards + CTA */}
      <section
        className={`${division.core_functions.length > 0 ? "bg-white" : "bg-soft-white"} py-14 sm:py-16`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="p-6">
              <ShieldCheck className="mb-3 h-6 w-6 text-royal-blue" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold text-deep-navy">
                Centralized Group Support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Backed by Praveen Groups of Companies in Kattipalayam, Namakkal District for
                structured coordination and accountability.
              </p>
            </Card>
            <Card className="p-6">
              <Cpu className="mb-3 h-6 w-6 text-royal-blue" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold text-deep-navy">
                Technology-Enabled Execution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Connected with our Corporate IT team for digital presence, software infrastructure,
                analytics, and streamlined service delivery.
              </p>
            </Card>
            <Card className="p-6">
              <HeartHandshake className="mb-3 h-6 w-6 text-royal-blue" aria-hidden="true" />
              <h3 className="font-heading text-lg font-bold text-deep-navy">
                Customer-First Commitment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Focused on transparent pricing, reliable product and service quality, and long-term
                community and client relationships.
              </p>
            </Card>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-deep-navy p-6 text-white sm:p-8">
            <div>
              <h2 className="font-heading text-xl font-bold sm:text-2xl">
                {isTrust
                  ? "Collaborate With Praveen Groups Trust Division"
                  : `Need Support From ${division.name}?`}
              </h2>
              <p className="mt-1 text-sm text-soft-white/80">
                Connect directly with our team or explore all five divisions across the group ecosystem.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href={isTrust ? "/community" : `/contact?service=${encodeURIComponent(division.slug)}`}
                variant="gold"
              >
                {isTrust ? "Open Community Collaboration" : "Talk To Our Team"}
              </Button>
              <Button href="/ecosystem" variant="outlineLight">
                View All Divisions
              </Button>
            </div>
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
