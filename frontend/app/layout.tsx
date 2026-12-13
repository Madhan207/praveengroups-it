import React from "react";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { IntroLoader } from "@/components/three/IntroLoader";
import { BackToTop } from "@/components/ui/BackToTop";
import { getDivisions, getServices, getSiteSettings } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";
import { buildOrganizationJsonLd } from "@/lib/seo";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Praveen Groups | Multi-Business Group & Digital Solutions",
    template: "%s | Praveen Groups of Companies",
  },
  description:
    "Praveen Groups Connects Business Capabilities With Technology And Digital Solutions Across Marketing, Development, E-Commerce, Design, and Multiple Sectors.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, divisions, services] = await Promise.all([
    getSiteSettings(),
    getDivisions(),
    getServices(),
  ]);

  const orgJsonLd = buildOrganizationJsonLd(settings);
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-WBFD4PF6";

  return (
    <html
      lang="en-IN"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-deep-navy antialiased">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Script
          id="gtm-script"
          async
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        />
        <Script
          id="gtm-datalayer"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-royal-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <IntroLoader />
        <Navbar divisions={divisions} services={services} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer settings={settings} divisions={divisions} services={services} />
        <BackToTop />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
