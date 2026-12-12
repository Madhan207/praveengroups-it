import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

import { EcosystemPreview } from "@/components/sections/EcosystemPreview";
import { HeroSection } from "@/components/sections/HeroSection";
import { Reveal } from "@/components/sections/Reveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { DivisionCard } from "@/components/ui/DivisionCard";
import { PageHeroBackdrop } from "@/components/ui/PageHeroBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Timeline } from "@/components/ui/Timeline";
import { getBusinesses, getDivisions, getTimelineEvents } from "@/lib/api";
import {
  CORPORATE_FUNCTIONS_GRID,
  CORPORATE_HIGHLIGHTS,
  PHILOSOPHY_STEPS,
  TRUST_AND_QUALITY_PILLARS,
  WHY_CHOOSE_POINTS,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Praveen Groups | Multi-Business Group & Digital Solutions",
  description:
    "Praveen Groups Connects Business Capabilities With Technology And Digital Solutions Across Marketing, Development, E-Commerce, Design, and Multiple Sectors.",
  path: "/",
});

export default async function HomePage() {
  const [divisions, businesses, timelineEvents] = await Promise.all([
    getDivisions(),
    getBusinesses(),
    getTimelineEvents(),
  ]);

  return (
    <>
      {/* 1. Hero */}
      <HeroSection businesses={businesses} />

      {/* 2. Corporate Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <SectionHeading
                  eyebrow="Corporate Overview"
                  title="Building, Connecting and Growing Businesses Through Technology"
                  subtitle="Praveen Groups of Companies is a diversified and centralized multi-business group that focuses on corporate IT management and is driven by digital technology, headquartered at Kattipalayam in the Namakkal District of Tamil Nadu."
                />
                <p className="mt-5 text-base leading-relaxed text-slate-grey">
                  We build, connect, manage, and grow businesses through technology
                  capabilities, digital solutions, product services, and customer-focused
                  operations — uniting e-commerce platforms and customer services on a
                  centralized corporate framework.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="/about" variant="secondary">
                    Explore About Our Group
                  </Button>
                  <Button href="/ecosystem" variant="outline">
                    View Ecosystem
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
          </Reveal>
        </div>
      </section>

      {/* 3. Five Corporate Pillars */}
      <section className="bg-deep-navy py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Five Corporate Pillars"
              title="One Corporate Framework. Five Specialized Divisions."
              subtitle="Each operating division combines domain focus with centralized corporate governance and digital technology."
              dark
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {divisions.map((division, idx) => (
                <DivisionCard key={division.slug} division={division} index={idx} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Philosophy: Build -> Connect -> Serve -> Grow */}
      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Our Business Philosophy"
              title="Build → Connect → Serve → Grow"
              subtitle="We believe sustainable businesses are built through strong foundations, connected operations, quality service, technology, and continuous improvement."
              align="center"
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PHILOSOPHY_STEPS.map((item, idx) => (
                <Card key={item.step} interactive className="relative">
                  <span className="text-xs font-bold uppercase tracking-widest text-royal-blue">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-heading text-2xl font-bold text-deep-navy">
                    {item.step}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Ecosystem Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Connected Corporate Network"
              title="Explore Our Business Ecosystem"
              subtitle="Select any division node below to inspect its connected businesses and official channels."
              align="center"
            />
            <EcosystemPreview divisions={divisions} />
          </Reveal>
        </div>
      </section>

      {/* 6. Corporate Functions */}
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-24">
        <PageHeroBackdrop
          imageSrc="/images/heroes/corporate-functions-studio.jpg"
          alt="Corporate IT and digital technology team collaborating"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Central Corporate IT & Digital"
                title="Technology That Helps Businesses Move Forward."
                subtitle="Our central corporate digital and technology function helps organizations launch, operate, market, automate, and scale."
                dark
              />
              <Button href="/plans" variant="gold" className="shrink-0">
                Compare Plans &amp; Packages
              </Button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {CORPORATE_FUNCTIONS_GRID.map((fn) => (
                <Link
                  key={fn.name}
                  href={`/corporate-functions/${fn.slug}`}
                  className="group flex min-h-[84px] items-center justify-between rounded-2xl border border-white/15 bg-deep-navy/70 p-5 transition-all hover:-translate-y-0.5 hover:border-electric-blue/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                >
                  <span className="font-heading text-base font-bold text-white group-hover:text-electric-blue">
                    {fn.name}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-soft-white/60 transition-transform group-hover:translate-x-1 group-hover:text-electric-blue"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Company Evolution */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Evolution & Roadmap"
                  title="From A Business Journey To A Unified Corporate Group"
                  subtitle="Documented milestones from our founding initiatives in 2020 to formal corporate holding unification in 2026 and our next chapter."
                />
                <div className="mt-6">
                  <Button href="/milestones" variant="outline">
                    View Full Milestones
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-7">
                <Timeline events={timelineEvents} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Why Choose Praveen Groups? + Built On Trust & Quality */}
      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionHeading
              eyebrow="Why Choose Praveen Groups?"
              title="One Corporate Framework. Multiple Business Capabilities."
              subtitle="Built on trust, focused on quality, and driven by technology and long-term customer relationships."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-2xl border border-slate-grey/15 bg-white p-5 shadow-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-royal-blue"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-base font-semibold text-deep-navy">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_AND_QUALITY_PILLARS.map((item) => (
                <Card key={item.title} className="p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-deep-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-grey">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="relative overflow-hidden bg-deep-navy py-16 text-white sm:py-24">
        <PageHeroBackdrop
          imageSrc="/images/heroes/home-cta.jpg"
          alt="Business partnership and strategic growth meeting"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-metallic-gold">
              Start Your Journey With Praveen Groups
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Your Business. Our Technology. Shared Growth.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-soft-white/85 sm:text-lg">
              Whether you are launching a business, building your digital presence,
              developing an application, starting an online store, improving your
              marketing or transforming existing operations, Praveen Groups can help build
              the right digital foundation.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button href="/plans" variant="gold" size="lg">
                Start Your Journey
              </Button>
              <Button href="/contact" variant="primary" size="lg">
                Discuss Your Requirement
              </Button>
              <Button href="/ecosystem" variant="outlineLight" size="lg">
                Explore Our Business Ecosystem
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
