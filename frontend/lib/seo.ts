import type { Metadata } from "next";

import { SITE_URL } from "./constants";
import type { SiteSetting } from "./types";

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  canonical?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  canonical,
}: MetadataOptions): Metadata {
  const url = canonical || `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Praveen Groups of Companies",
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildOrganizationJsonLd(settings?: SiteSetting | null) {
  const sameAs = [
    settings?.facebook_url,
    settings?.instagram_url,
    settings?.linkedin_url,
    settings?.youtube_url,
    settings?.x_url,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings?.organization_name || "PRAVEEN GROUPS OF COMPANIES",
    url: settings?.primary_domain || "https://praveengroups.in",
    email: settings?.email || "praveengroupsofcompanies@gmail.com",
    telephone: settings?.corporate_phone || "+91 9488483452",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kattipalayam, Namakkal District",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs,
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildServiceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: "PRAVEEN GROUPS OF COMPANIES",
      url: "https://praveengroups.in",
    },
    areaServed: "IN",
    url: `${SITE_URL}${path}`,
  };
}
