import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceBySlug, getServices } from "@/lib/api";
import { CLIENT_PROJECT_PROCESS } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildMetadata, buildServiceJsonLd } from "@/lib/seo";

interface CorporateFunctionPageProps {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: CorporateFunctionPageProps) {
  const { service: slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      description: "Requested corporate function could not be found.",
      path: `/corporate-functions/${slug}`,
    });
  }
  return buildMetadata({
    title: service.meta_title || `${service.name} | Corporate Functions | Praveen Groups`,
    description: service.meta_description || service.short_description,
    path: `/corporate-functions/${service.slug}`,
    canonical: service.canonical_url || undefined,
  });
}

export default async function CorporateFunctionPage({ params }: CorporateFunctionPageProps) {
  const { service: slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
  ]);
  if (!service) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Corporate Functions", path: `/corporate-functions/${allServices[0]?.slug || service.slug}` },
    { name: service.name, path: `/corporate-functions/${service.slug}` },
  ]);
  const serviceJsonLd = buildServiceJsonLd(
    service.name,
    service.short_description,
    `/corporate-functions/${service.slug}`
  );

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/corporate-functions-studio.jpg" alt="Corporate IT and digital functions studio" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[
              { label: "Home", href: "/" },
              { label: "Corporate Functions" },
              { label: service.name },
            ]}
          />

          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-metallic-gold">
            Technology That Helps Businesses Move Forward.
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-3 font-heading text-xl font-semibold text-electric-blue">
            {service.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-soft-white/80">
            {service.overview || service.short_description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={`/contact?service=${encodeURIComponent(service.slug)}`}
              variant="gold"
              size="lg"
            >
              {service.cta_label || "Discuss Your Requirement"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/plans" variant="outlineLight" size="lg">
              Compare All Plans
            </Button>
          </div>

          {/* Service switcher */}
          <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {allServices.map((item) => (
              <Link
                key={item.slug}
                href={`/corporate-functions/${item.slug}`}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  item.slug === service.slug
                    ? "bg-electric-blue text-white"
                    : "border border-white/15 bg-white/5 text-soft-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Scope & Sub-services */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Service Capabilities"
            title={`What We Deliver in ${service.name}`}
            subtitle="Structured execution from discovery and architecture to launch and continuous growth."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {service.sub_services.map((group) => (
              <Card key={group.title} className="bg-soft-white/60 p-6 sm:p-7">
                <h2 className="font-heading text-xl font-bold text-deep-navy">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-deep-navy">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Packages for this Service */}
      {service.package_categories.length > 0 && (
        <section className="bg-soft-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            {service.package_categories.map((cat) => (
              <div key={cat.slug}>
                <SectionHeading
                  eyebrow="Transparent Packages"
                  title={cat.name}
                  subtitle={cat.description}
                />
                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {cat.packages.map((pkg) => (
                    <PricingCard key={pkg.slug} pkg={pkg} categoryName={cat.name} />
                  ))}
                </div>
                {cat.pricing_notes.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-slate-grey/15 bg-white p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-deep-navy">
                      Applicable Terms &amp; Rules
                    </p>
                    <ul className="mt-2 grid gap-1.5 text-xs text-slate-grey sm:grid-cols-2">
                      {cat.pricing_notes.map((n) => (
                        <li key={n}>• {n}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 12-Step Client Project Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Digital Growth Journey"
            title="From Idea To Launch — One Structured Process"
            subtitle="Brand → Website → App → Marketing → Leads → Customers → Sales → Analytics → Growth"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {CLIENT_PROJECT_PROCESS.map((step) => (
              <Card key={step.number} className="p-5">
                <span className="font-heading text-xs font-bold uppercase tracking-widest text-royal-blue">
                  Step {step.number}
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-deep-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-grey">
                  {step.detail}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
