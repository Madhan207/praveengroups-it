import React from "react";

import { EcosystemDirectory } from "@/components/sections/EcosystemDirectory";
import { getDivisions } from "@/lib/api";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Business Ecosystem | Praveen Groups of Companies",
  description:
    "Explore the five corporate pillars and all operating businesses and trusts of Praveen Groups of Companies on one complete interactive page.",
  path: "/ecosystem",
});

export default async function EcosystemPage() {
  const divisions = await getDivisions();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Ecosystem", path: "/ecosystem" },
  ]);

  return (
    <>
      <EcosystemDirectory divisions={divisions} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
