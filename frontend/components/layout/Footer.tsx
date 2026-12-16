import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { BrandLogo } from "@/components/ui/BrandLogo";
import type { Division, ServiceItem, SiteSetting } from "@/lib/types";

interface FooterProps {
  settings: SiteSetting;
  divisions: Division[];
  services: ServiceItem[];
}

export function Footer({ settings, divisions, services }: FooterProps) {
  const year = new Date().getFullYear();

  const contacts = [
    { label: "Corporate Office (Praveen Groups of Companies)", phone: settings.corporate_phone },
    { label: "Praveen Mart — Technical & Customer Support", phone: settings.technical_support_phone },
    { label: "Accounts & Billing (All Divisions)", phone: settings.accounts_billing_phone },
    { label: "Events & Studio", phone: settings.business_enquiries_phone },
    { label: "Transports & Travels", phone: settings.customer_care_phone },
  ];

  return (
    <footer className="border-t border-white/10 bg-deep-navy text-soft-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Corporate intro */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-soft-white/75">
              {settings.positioning}. Connecting business capabilities with technology,
              digital solutions, product services, and customer-focused operations across
              multiple sectors.
            </p>
            <p className="mt-4 flex items-start gap-2 text-xs text-soft-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-metallic-gold" aria-hidden="true" />
              <span>{settings.headquarters_location}</span>
            </p>

            {/* Social Links */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Groups on Facebook"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-soft-white transition-colors hover:border-electric-blue hover:bg-white/10 hover:text-white"
                >
                  <Facebook className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              )}
              <a
                href={settings.instagram_url || "https://www.instagram.com/praveengroups.in/"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Praveen Groups on Instagram"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-soft-white transition-colors hover:border-electric-blue hover:bg-white/10 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-metallic-gold" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={
                  settings.linkedin_url ||
                  "https://www.linkedin.com/company/praveen-groups-of-companies"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Praveen Groups on LinkedIn"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-soft-white transition-colors hover:border-electric-blue hover:bg-white/10 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Five Divisions */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-metallic-gold">
              Five Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-soft-white/75">
              {divisions.map((div) => (
                <li key={div.slug}>
                  <Link href={`/ecosystem/${div.slug}`} className="hover:text-white">
                    {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Functions */}
          <div className="sm:col-span-6 lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-metallic-gold">
              Corporate Functions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-soft-white/75">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link href={`/corporate-functions/${srv.slug}`} className="hover:text-white">
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Contacts */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-metallic-gold">
              Corporate Contacts
            </h2>
            <div className="mt-4">
              <div className="space-y-2">
                <a
                  href="mailto:admin@praveengroups.in"
                  className="flex items-center gap-2 text-xs font-medium text-soft-white/95 hover:text-white sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-electric-blue" aria-hidden="true" />
                  <span className="whitespace-nowrap">admin@praveengroups.in</span>
                </a>
                {settings.email && settings.email.toLowerCase() !== "admin@praveengroups.in" && (
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2 text-xs font-medium text-soft-white/95 hover:text-white sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-electric-blue" aria-hidden="true" />
                    <span className="whitespace-nowrap">{settings.email}</span>
                  </a>
                )}
              </div>

              <div className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10 bg-dark-blue/40 px-4">
                {contacts.map((c) => (
                  <div
                    key={c.label}
                    className="flex flex-col gap-1 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="text-soft-white/75">{c.label}</span>
                    <a
                      href={`tel:${c.phone.replace(/\s+/g, "")}`}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold tabular-nums text-white hover:text-electric-blue"
                    >
                      <Phone className="h-3 w-3 shrink-0 text-electric-blue" aria-hidden="true" />
                      <span>{c.phone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-soft-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {settings.organization_name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/contact" className="hover:text-white">
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
