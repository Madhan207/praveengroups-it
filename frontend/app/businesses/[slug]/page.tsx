import React from "react";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Cpu, ExternalLink, Phone } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DIVISION_IMAGE_MAP: Record<string, string> = {
  "holding-corporate-it": "/images/divisions/holding-corporate-it.jpg",
  "e-commerce": "/images/divisions/e-commerce.jpg",
  service: "/images/divisions/service.jpg",
  trust: "/images/divisions/trust.jpg",
  "travels-transport": "/images/divisions/travels-transport.jpg",
};
import { getBusinessBySlug, getBusinesses } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

interface BusinessPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const businesses = await getBusinesses();
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: BusinessPageProps) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  if (!business) {
    return buildMetadata({
      title: "Business Not Found",
      description: "Requested business profile could not be found.",
      path: `/businesses/${slug}`,
    });
  }
  return buildMetadata({
    title: business.meta_title || `${business.name} | Praveen Groups`,
    description: business.meta_description || business.short_description,
    path: `/businesses/${business.slug}`,
    canonical: business.canonical_url || undefined,
  });
}

export default async function BusinessProfilePage({ params }: BusinessPageProps) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  if (!business) notFound();

  const isTrust = business.division_accent === "trust";
  const heroBg =
    business.cover_image ||
    DIVISION_IMAGE_MAP[business.division_slug] ||
    "/images/divisions/holding-corporate-it.jpg";
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ecosystem", path: "/ecosystem" },
    { name: business.division_name, path: `/ecosystem/${business.division_slug}` },
    { name: business.name, path: `/businesses/${business.slug}` },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc={heroBg} alt={`${business.name} background`} />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Ecosystem", href: "/ecosystem" },
              { label: business.division_name, href: `/ecosystem/${business.division_slug}` },
              { label: business.name },
            ]}
          />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <SectionHeading
                as="h1"
                dark
                eyebrow={business.division_name}
                title={business.name}
                subtitle={business.subtitle || business.short_description}
              />
              <p className="mt-5 text-base leading-relaxed text-soft-white/80">
                {business.full_description || business.short_description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                href={isTrust ? "/community" : `/contact?service=${encodeURIComponent(business.slug)}`}
                variant="gold"
              >
                {isTrust ? "Collaborate With Trust" : `Enquire About ${business.name}`}
              </Button>
              {business.website_url && (
                <Button href={business.website_url} external variant="outlineLight">
                  Visit Official Website
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Focus Areas & Services */}
            <div className="space-y-8 lg:col-span-8">
              {business.focus_areas.length > 0 && (
                <Card className="p-6 sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-deep-navy">
                    Focus Areas
                  </h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {business.focus_areas.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl bg-soft-white px-4 py-3 text-sm font-medium text-deep-navy"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-royal-blue"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {business.services_offered.length > 0 && (
                <Card className="p-6 sm:p-8">
                  <h2 className="font-heading text-xl font-bold text-deep-navy">
                    Services &amp; Offerings
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {business.services_offered.map((srv) => (
                      <li
                        key={srv}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-grey/15 px-4 py-3 text-sm font-medium text-deep-navy"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full bg-royal-blue"
                          aria-hidden="true"
                        />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {/* Planned digital capabilities (Praveen Transports) */}
              {business.planned_digital_capabilities.length > 0 && (
                <Card className="border-royal-blue/25 bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-5 w-5 text-royal-blue" aria-hidden="true" />
                    <h2 className="font-heading text-xl font-bold text-deep-navy">
                      Planned digital capabilities
                    </h2>
                  </div>
                  <p className="mt-2 text-sm text-slate-grey">
                    The following digital logistics capabilities are planned as part of
                    Praveen Transports&apos; technology roadmap:
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {business.planned_digital_capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="rounded-xl bg-soft-white px-4 py-3 text-sm font-semibold text-deep-navy"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>

            {/* Sidebar: Official Channels & Support */}
            <aside className="space-y-6 lg:col-span-4">
              <Card className="p-6">
                <h2 className="font-heading text-lg font-bold text-deep-navy">
                  Official Links &amp; Channels
                </h2>
                <div className="mt-4 space-y-3 text-sm">
                  {business.website_url && (
                    <a
                      href={business.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-grey/20 px-4 py-2.5 font-medium text-royal-blue hover:border-royal-blue"
                    >
                      <span>Official Website</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {business.facebook_url && (
                    <a
                      href={business.facebook_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-grey/20 px-4 py-2.5 font-medium text-deep-navy hover:border-royal-blue hover:text-royal-blue"
                    >
                      <span>Facebook Page</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {business.instagram_url && (
                    <a
                      href={business.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-grey/20 px-4 py-2.5 font-medium text-deep-navy hover:border-royal-blue hover:text-royal-blue"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {business.support_phones.length > 0 && (
                  <div className="mt-6 border-t border-slate-grey/15 pt-5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-grey">
                      Direct Contact
                    </h3>
                    <div className="mt-2.5 space-y-2">
                      {business.support_phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="flex items-center gap-2 text-sm font-semibold text-deep-navy hover:text-royal-blue"
                        >
                          <Phone className="h-4 w-4 text-royal-blue" aria-hidden="true" />
                          <span>{phone}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {business.support_hours && (
                  <p className="mt-4 flex items-center gap-2 text-xs text-slate-grey">
                    <Clock className="h-4 w-4 text-royal-blue" aria-hidden="true" />
                    <span>{business.support_hours}</span>
                  </p>
                )}
              </Card>
            </aside>
          </div>

          {/* Attached Packages (e.g. Praveen DJ Events) */}
          {business.package_categories.map((cat) => (
            <div key={cat.slug} className="mt-14">
              <SectionHeading
                eyebrow="Service Packages"
                title={cat.name}
                subtitle={cat.description}
              />
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cat.packages.map((pkg) => (
                  <PricingCard key={pkg.slug} pkg={pkg} />
                ))}
              </div>
              {cat.pricing_notes.length > 0 && (
                <div className="mt-6 rounded-2xl border border-slate-grey/15 bg-white p-5 text-xs leading-relaxed text-slate-grey">
                  {cat.pricing_notes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
