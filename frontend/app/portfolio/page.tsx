import React from "react";
import { ExternalLink, FolderCheck } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPortfolioItems } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio | Praveen Groups of Companies",
  description:
    "Approved client implementations and digital projects delivered by Praveen Groups of Companies.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const items = await getPortfolioItems();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/divisions/service.jpg" alt="Corporate portfolio" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Approved Implementations"
            title="Corporate & Digital Portfolio"
            subtitle="Only verified, client-approved implementations published via the Praveen Groups CMS appear here."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {items.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <Card key={item.slug} className="p-6">
                  {item.client_sector && (
                    <span className="rounded-lg bg-royal-blue/10 px-2.5 py-1 text-xs font-semibold text-royal-blue">
                      {item.client_sector}
                    </span>
                  )}
                  <h2 className="mt-3 font-heading text-xl font-bold text-deep-navy">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                    {item.summary}
                  </p>
                  {item.project_url && (
                    <a
                      href={item.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal-blue"
                    >
                      Visit Project
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mx-auto max-w-2xl p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                <FolderCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                Portfolio Case Studies Pending Publication
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Approved client case studies are published exclusively after formal client
                sign-off in our CMS. Discuss your project requirements with our team directly.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button href="/plans" variant="primary">
                  View Plans &amp; Solutions
                </Button>
                <Button href="/contact" variant="outline">
                  Talk To Our Team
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
