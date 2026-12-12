import React from "react";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { getPostBySlug, getPosts } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Article Not Found",
      description: "Requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }
  return buildMetadata({
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    path: `/blog/${post.slug}`,
    canonical: post.canonical_url || undefined,
  });
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at || undefined,
    publisher: {
      "@type": "Organization",
      name: "PRAVEEN GROUPS OF COMPANIES",
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <article className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          {post.category && (
            <span className="inline-flex rounded-lg bg-royal-blue/10 px-3 py-1 text-xs font-semibold text-royal-blue">
              {post.category}
            </span>
          )}
          <h1 className="mt-3 font-heading text-3xl font-bold text-deep-navy sm:text-4xl">
            {post.title}
          </h1>
          {post.published_at && (
            <p className="mt-2 text-xs text-slate-grey">
              Published {new Date(post.published_at).toLocaleDateString("en-IN")}
            </p>
          )}
          <div className="mt-8 space-y-4 whitespace-pre-line text-base leading-relaxed text-deep-navy">
            {post.body}
          </div>
          <div className="mt-10 border-t border-slate-grey/15 pt-6">
            <Button href="/blog" variant="outline">
              Back to Blog
            </Button>
          </div>
        </div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
