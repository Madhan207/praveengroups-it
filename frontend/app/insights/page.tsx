import React from "react";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPosts } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights & Updates | Praveen Groups of Companies",
  description:
    "Corporate announcements, technology initiatives, and ecosystem updates from Praveen Groups of Companies.",
  path: "/insights",
});

export default async function InsightsPage() {
  const insights = await getPosts("insight");
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights & Updates", path: "/insights" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/divisions/holding-corporate-it.jpg" alt="Insights and updates" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Insights & Updates" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Corporate Newsroom"
            title="Insights & Updates"
            subtitle="Business announcements, technology initiatives, community activities, and growth updates across Praveen Groups."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {insights.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {insights.map((item) => (
                <Card key={item.slug} interactive className="p-6">
                  <h2 className="font-heading text-xl font-bold text-deep-navy">
                    <Link href={`/blog/${item.slug}`} className="hover:text-royal-blue">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-royal-blue"
                  >
                    Read Update
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mx-auto max-w-2xl p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                <Newspaper className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                Updates Published via Corporate CMS
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Verified announcements and ecosystem growth updates will appear here as they
                are published. You can subscribe for updates on our Community page.
              </p>
              <div className="mt-6">
                <Button href="/community" variant="primary">
                  Stay Connected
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
