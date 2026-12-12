import React from "react";
import { AlertTriangle } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { getPageBySlug } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions | Praveen Groups of Companies",
  description: "Terms and Conditions for Praveen Groups of Companies (praveengroups.in).",
  path: "/terms",
});

export default async function TermsPage() {
  const page = await getPageBySlug("terms");
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms" },
  ]);

  return (
    <section className="bg-soft-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
        />

        <Card className="p-6 sm:p-10">
          <h1 className="font-heading text-3xl font-bold text-deep-navy">
            {page?.title || "Terms & Conditions"}
          </h1>

          {(page?.needs_legal_review ?? true) && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-metallic-gold/50 bg-metallic-gold/15 p-4 text-sm text-deep-navy">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-metallic-gold"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Marked for Legal Review</p>
                <p className="mt-0.5 text-xs text-slate-grey">
                  This editable draft is pending formal legal review and approval in the
                  Praveen Groups CMS before final publication.
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-4 whitespace-pre-line text-sm leading-relaxed text-deep-navy sm:text-base">
            {page?.body ||
              "Every technology, marketing, design, or service engagement with Praveen Groups of Companies is governed by an approved quotation, scope of work, or service agreement."}
          </div>
        </Card>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </section>
  );
}
