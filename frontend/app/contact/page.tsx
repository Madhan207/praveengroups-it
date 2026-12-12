import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { FAQ, type FAQItem } from "@/components/ui/FAQ";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Get In Touch | Praveen Groups of Companies",
  description:
    "Contact Praveen Groups of Companies in Kattipalayam, Namakkal District, Tamil Nadu for corporate enquiries, digital services, technical support, customer care, or billing.",
  path: "/contact",
});

const CONTACT_FAQS: FAQItem[] = [
  {
    question: "How is final pricing determined for custom digital or IT projects?",
    answer:
      "Every custom website, mobile app, digital marketing, or enterprise transformation project follows a requirement-based model governed by an approved quotation and scope of work.",
  },
  {
    question: "Are third-party services included in package prices?",
    answer:
      "External costs such as domain registration, hosting, cloud servers, paid APIs, advertising spend, SMS/WhatsApp services, and premium licenses may be charged separately as detailed in the quotation.",
  },
  {
    question: "How quickly does the team respond to enquiries?",
    answer:
      "All submitted enquiries are stored in our corporate management system and routed to the appropriate department (Business Enquiries, Technical Support, Customer Care, or Accounts & Billing).",
  },
];

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ service }, settings] = await Promise.all([searchParams, getSiteSettings()]);
  const prefilledService = service ? service.trim() : "";

  const departments = [
    { label: "Corporate Office — Praveen Groups of Companies", phone: settings.corporate_phone },
    { label: "Praveen Mart — Technical & Customer Support", phone: settings.technical_support_phone },
    { label: "Accounts & Billing (All Divisions)", phone: settings.accounts_billing_phone },
    { label: "Events & Studio", phone: settings.business_enquiries_phone },
    { label: "Transports & Travels", phone: settings.customer_care_phone },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Get In Touch", path: "/contact" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/contact.jpg" alt="Praveen Groups corporate headquarters" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "Get In Touch" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Contact Us"
            title="Let's Build Something That Grows."
            subtitle="Have a business requirement, project idea, partnership opportunity, or service requirement? Our team is ready to understand your requirements and help you identify the right solution."
          />
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-deep-navy">
                  Send an Enquiry
                </h2>
                <p className="mt-1.5 text-sm text-slate-grey">
                  {prefilledService
                    ? `Enquiry pre-selected for "${prefilledService}". Complete your details below.`
                    : "Choose your enquiry type and share your requirements."}
                </p>
                <div className="mt-6">
                  <EnquiryForm
                    defaultType={prefilledService ? "service" : "business"}
                    prefilledService={prefilledService}
                  />
                </div>
              </Card>
            </div>

            {/* Direct Corporate Contact Details */}
            <aside className="space-y-6 lg:col-span-5">
              <Card className="p-6 sm:p-8">
                <h2 className="font-heading text-xl font-bold text-deep-navy">
                  Corporate Headquarters
                </h2>
                <p className="mt-3 font-heading text-base font-semibold text-deep-navy">
                  {settings.organization_name}
                </p>
                <p className="mt-2 flex items-start gap-2.5 text-sm text-slate-grey">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-royal-blue"
                    aria-hidden="true"
                  />
                  <span>
                    {settings.street_address ? `${settings.street_address}, ` : ""}
                    {settings.headquarters_location}
                    {settings.postal_code ? ` - ${settings.postal_code}` : ""}
                  </span>
                </p>

                <div className="mt-5 border-t border-slate-grey/15 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-grey">
                    Email
                  </p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-1.5 inline-flex items-center gap-2 break-all text-sm font-semibold text-royal-blue hover:text-electric-blue sm:text-base"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{settings.email}</span>
                  </a>
                </div>

                <div className="mt-6 border-t border-slate-grey/15 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-grey">
                    Department Helplines
                  </p>
                  <div className="mt-3 space-y-3">
                    {departments.map((dept) => (
                      <div
                        key={dept.label}
                        className="flex flex-col gap-1.5 rounded-xl bg-soft-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                      >
                        <span className="text-sm font-medium text-deep-navy">
                          {dept.label}
                        </span>
                        <a
                          href={`tel:${dept.phone.replace(/\s+/g, "")}`}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-bold text-royal-blue hover:text-electric-blue"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{dept.phone}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {settings.whatsapp_number && (
                  <div className="mt-5 border-t border-slate-grey/15 pt-5">
                    <a
                      href={`https://wa.me/${settings.whatsapp_number.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                )}

                {settings.show_map_embed && settings.map_embed_url && (
                  <div className="mt-6 overflow-hidden rounded-xl border border-slate-grey/15">
                    <iframe
                      title="Praveen Groups Corporate Office Location"
                      src={settings.map_embed_url}
                      className="h-56 w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                )}
              </Card>
            </aside>
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow="Support & Enquiries"
              title="Frequently Asked Questions"
            />
            <div className="mt-6">
              <FAQ items={CONTACT_FAQS} />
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
