import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPosts } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog | Praveen Groups of Companies",
  description:
    "Articles and educational guides on digital marketing, SEO, web platforms, and business growth from Praveen Groups.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts("blog");
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/corporate-functions.jpg" alt="Praveen Groups blog" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs dark items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Knowledge & Resources"
            title="Praveen Groups Blog"
            subtitle="Practical insights on digital marketing, SEO, business websites, mobile apps, and multi-sector operations."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Card key={post.slug} interactive className="flex flex-col justify-between p-6">
                  <div>
                    {post.category && (
                      <span className="rounded-lg bg-royal-blue/10 px-2.5 py-1 text-xs font-semibold text-royal-blue">
                        {post.category}
                      </span>
                    )}
                    <h2 className="mt-3 font-heading text-xl font-bold text-deep-navy">
                      <Link href={`/blog/${post.slug}`} className="hover:text-royal-blue">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-grey/15">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-blue hover:text-electric-blue"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mx-auto max-w-2xl p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-deep-navy">
                Articles Will Appear Here Once Published
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                Our editorial team publishes verified guides and corporate articles through
                the Praveen Groups CMS. Subscribe on our Community page to receive updates.
              </p>
              <div className="mt-6">
                <Button href="/community" variant="primary">
                  Subscribe for Updates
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
