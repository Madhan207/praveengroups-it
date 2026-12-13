import React from "react";
import { CheckCircle2, Compass, Eye, ShieldCheck, Target } from "lucide-react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/Timeline";
import { getTimelineEvents } from "@/lib/api";
import {
  CORE_VALUES,
  CORPORATE_HIGHLIGHTS,
  MISSION_TEXT,
  TRUST_AND_QUALITY_PILLARS,
  VISION_TEXT,
} from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Our Group | Praveen Groups of Companies",
  description:
    "Learn about Praveen Groups of Companies — our multi-business holding model, centralized IT management, 2020–2026 evolution, mission, vision, and core values.",
  path: "/about",
});

const SECTORS = [
  "Digital Technology",
  "Electricals & Electronics",
  "E-Commerce & Retail",
  "Lifestyle & Fashion",
  "Entertainment & Media",
  "Travel, Transport & Logistics",
  "Construction Materials",
  "Agriculture & Organic Products",
  "Spiritual Products",
  "Education & Social Welfare",
];

export default async function AboutPage() {
  const timelineEvents = await getTimelineEvents();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Our Group", path: "/about" },
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-20">
        <PageHeroBackdrop imageSrc="/images/heroes/about.jpg" alt="Praveen Groups headquarters" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            dark
            items={[{ label: "Home", href: "/" }, { label: "About Our Group" }]}
          />
          <SectionHeading
            as="h1"
            dark
            eyebrow="Journey Started in 2020 • Officially Established in 2026"
            title="Journey Of Praveen Groups Of Companies And Our Ecosystem"
            subtitle="Praveen Groups of Companies operates as a centralized holding and corporate management organization supporting multiple business divisions across different sectors."
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-soft-white/80">
            Our Objective Is Simple: Build Strong Businesses. Create Better Customer
            Experiences. Use Technology To Accelerate Growth.
          </p>
        </div>
      </section>

      {/* Corporate Structure & Sectors */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Multi-Business Model"
                title="Centralized Corporate & IT Management"
                subtitle="From regional initiatives in 2020 to formal holding unification in 2026, Praveen Groups connects diverse commercial and social divisions under one technology-driven structure."
              />
              <p className="mt-4 text-sm leading-relaxed text-slate-grey sm:text-base">
                Rather than operating each venture in isolation, our parent corporate structure
                provides shared governance, brand architecture, digital engineering, marketing,
                process management, and strategic business development from our Kattipalayam
                headquarters — allowing each division to focus deeply on customer delivery.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {SECTORS.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full border border-slate-grey/20 bg-soft-white px-3.5 py-1.5 text-xs font-semibold text-deep-navy"
                  >
                    {sector}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/ecosystem" variant="primary">
                  Explore Five Divisions
                </Button>
                <Button href="/contact" variant="outline">
                  Connect With Us
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {CORPORATE_HIGHLIGHTS.map((item) => (
                <Card key={item.label} className="bg-soft-white/75 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-royal-blue">
                    {item.label}
                  </p>
                  <p className="mt-2 font-heading text-base font-bold text-deep-navy">
                    {item.value}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section id="mission" className="scroll-mt-24 bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Vision & Values"
            title="Guided By Purpose, Quality & Innovation"
            align="center"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Card className="p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-deep-navy">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-grey">{MISSION_TEXT}</p>
            </Card>

            <Card className="border-metallic-gold/30 bg-deep-navy p-8 text-white" dark>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-metallic-gold/20 text-metallic-gold">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-soft-white/85">{VISION_TEXT}</p>
            </Card>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-grey/15 bg-white p-8 shadow-card">
            <div className="flex items-center gap-3">
              <Compass className="h-6 w-6 text-royal-blue" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold text-deep-navy">Our Core Values</h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val) => (
                <div
                  key={val}
                  className="flex items-center gap-2.5 rounded-xl bg-soft-white px-4 py-3 text-sm font-semibold text-deep-navy"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-blue" aria-hidden="true" />
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="milestones" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Milestones"
            title="Company Evolution (2020 – 2026 & Beyond)"
            align="center"
          />
          <div className="mt-10">
            <Timeline events={timelineEvents} />
          </div>
        </div>
      </section>

      {/* Built on Trust & Quality */}
      <section id="governance" className="bg-soft-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Governance & Standards"
            title="Built On Trust & Quality"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_AND_QUALITY_PILLARS.map((item) => (
              <Card key={item.title} className="p-5">
                <ShieldCheck className="mb-3 h-5 w-5 text-royal-blue" aria-hidden="true" />
                <h3 className="font-heading text-base font-bold text-deep-navy">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-grey">
                  {item.description}
                </p>
              </Card>
            ))}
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
