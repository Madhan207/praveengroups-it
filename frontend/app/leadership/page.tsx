import React from "react";
import { Users } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLeaders } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Leadership | Praveen Groups of Companies",
  description: "Corporate leadership directory for Praveen Groups of Companies.",
  path: "/leadership",
});

export default async function LeadershipPage() {
  const leaders = await getLeaders();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Leadership", path: "/leadership" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/home-cta.jpg" alt="Group leadership boardroom" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Leadership" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Corporate Governance"
            title="Group Leadership"
            subtitle="Centralized corporate leadership and divisional management at Praveen Groups of Companies."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {leaders.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {leaders.map((leader) => (
                <Card key={leader.id} className="p-6">
                  <h2 className="font-heading text-xl font-bold text-deep-navy">
                    {leader.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-royal-blue">{leader.role}</p>
                  {leader.bio && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-grey">{leader.bio}</p>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mx-auto max-w-2xl p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                Leadership Profiles Managed via Corporate CMS
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Verified executive profiles and board biographies are published here once
                approved in the Praveen Groups CMS. For corporate governance enquiries, please
                contact our Corporate Office.
              </p>
              <div className="mt-6">
                <Button href="/contact" variant="primary">
                  Contact Corporate Office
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
