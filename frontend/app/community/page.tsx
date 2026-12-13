import React from "react";
import Link from "next/link";
import { ArrowRight, Bell, CheckCircle2, HeartHandshake, Users } from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDivisionBySlug } from "@/lib/api";
import { COMMUNITY_COLLABORATION_OPTIONS, COMMUNITY_FOCUS_AREAS } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Community Collaboration | Praveen Groups of Companies",
  description:
    "Collaborate with Praveen Welfare Trust and Praveen Educational Trust on education, social welfare, skill development, youth empowerment, and community initiatives.",
  path: "/community",
});

export default async function CommunityPage() {
  const trustDivision = await getDivisionBySlug("trust");
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Community Collaboration", path: "/community" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-deep-navy to-dark-blue py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/divisions/trust.jpg" alt="Praveen Groups community collaboration" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Community Collaboration" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Trust Division & Community Initiatives"
            title="Creating Opportunities. Supporting Communities."
            subtitle="Through Praveen Welfare Trust and Praveen Educational Trust, we support individuals, students, families, and communities while welcoming responsible social collaboration."
          />
          <p className="mt-4 max-w-3xl text-sm font-medium uppercase tracking-wider text-metallic-gold">
            Trust Division — Turning Support into Opportunity and Service into Social Impact.
          </p>
        </div>
      </section>

      {/* Our Two Trusts */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Social Impact Trusts"
            title="Supporting Education, Welfare & Empowerment"
            subtitle="Focused on social welfare, student support, skill development, career guidance, and community development."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {(trustDivision?.businesses ?? []).map((trust) => (
              <Card
                key={trust.slug}
                className="border-metallic-gold/30 bg-soft-white p-7"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-metallic-gold/20 text-deep-navy">
                  <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-deep-navy">
                  {trust.name}
                </h2>
                {trust.subtitle && (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-royal-blue">
                    {trust.subtitle}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                  {trust.short_description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {trust.focus_areas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-slate-grey/15 bg-white px-3 py-1 text-xs font-medium text-deep-navy"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href={`/ecosystem/trust#${trust.slug}-details`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-royal-blue hover:text-electric-blue"
                  >
                    View Trust Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          {/* Focus Areas & Collaboration Options */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Card className="p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-deep-navy">
                Key Focus Areas
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {COMMUNITY_FOCUS_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl bg-soft-white px-4 py-3 text-sm font-semibold text-deep-navy"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-royal-blue"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-royal-blue" aria-hidden="true" />
                <h3 className="font-heading text-xl font-bold text-deep-navy">
                  Who Can Collaborate With Us
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-grey">
                We welcome collaboration with individuals and organizations who share our
                commitment to education and social development:
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {COMMUNITY_COLLABORATION_OPTIONS.map((opt) => (
                  <div
                    key={opt}
                    className="rounded-xl border border-slate-grey/15 px-4 py-3 text-sm font-semibold text-deep-navy"
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Forms: Trust Collaboration + Stay Connected */}
      <section id="collaboration-form" className="scroll-mt-24 bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <SectionHeading
                  eyebrow="Collaboration Form"
                  title="Propose a Community Collaboration"
                  subtitle="Connect with our Trust Division team as an educational institution, organisation, business, volunteer, donor, or community group."
                />
                <div className="mt-6">
                  <EnquiryForm defaultType="community_collaboration" />
                </div>
              </Card>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 sm:p-8">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                  <Bell className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-deep-navy">
                  Stay Connected — Growing With Our Community
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                  Join our community and receive updates about business updates, new
                  services, technology initiatives, community activities, announcements, and
                  growth stories.
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    defaultType="updates_subscription"
                    compactUpdates
                    submitLabel="Subscribe for Updates"
                  />
                </div>
              </Card>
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
