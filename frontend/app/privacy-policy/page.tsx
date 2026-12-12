import React from "react";
import { AlertTriangle } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { getPageBySlug } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | Praveen Groups of Companies",
  description: "Privacy Policy for Praveen Groups of Companies (praveengroups.in).",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const page = await getPageBySlug("privacy-policy");
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <section className="bg-soft-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />

        <Card className="p-6 sm:p-10">
          <h1 className="font-heading text-3xl font-bold text-deep-navy">
            {page?.title || "Privacy Policy"}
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
              "Praveen Groups of Companies collects contact details submitted voluntarily through enquiry forms solely to respond to requests. Contact praveengroupsofcompanies@gmail.com for any privacy enquiry."}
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
