"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { StaticNetworkFallback } from "@/components/three/StaticNetworkFallback";
import { Button } from "@/components/ui/Button";
import type { BusinessSummary } from "@/lib/types";

const HeroNetworkCanvas = dynamic(
  () => import("@/components/three/HeroNetworkCanvas").then((mod) => mod.HeroNetworkCanvas),
  {
    ssr: false,
    loading: () => <StaticNetworkFallback />,
  }
);

const DEFAULT_COMPANIES = [
  "PraveenMart",
  "Praveen Lifestyles",
  "Praveen Electro World",
  "Praveen Global Enterprises",
  "Praveen Spiritual Stores",
  "Namma Mannu",
  "Praveen Electronics",
  "Praveen Events",
  "Praveen Studios Entertainment",
  "Praveen Welfare Trust",
  "Praveen Educational Trust",
  "Praveen Transports",
];

interface HeroSectionProps {
  businesses?: BusinessSummary[];
}

export function HeroSection({ businesses = [] }: HeroSectionProps) {
  const companyNames = useMemo(() => {
    const names = businesses
      .map((b) => b.name)
      .filter((n) => n && n.toLowerCase() !== "praveen groups of companies");
    return names.length > 0 ? names : DEFAULT_COMPANIES;
  }, [businesses]);

  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(companyNames[0] || "PraveenMart");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayedText(companyNames[0] || "PraveenMart");
      return;
    }

    const currentWord = companyNames[wordIndex % companyNames.length];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % companyNames.length);
    } else {
      const nextLength = isDeleting
        ? Math.max(0, displayedText.length - 1)
        : displayedText.length + 1;
      const delay = isDeleting ? 38 : 68;
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentWord.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [companyNames, displayedText, isDeleting, reducedMotion, wordIndex]);

  return (
    <section className="relative overflow-hidden bg-deep-navy text-white">
      {/* Priority architectural hero backdrop for fast LCP discovery */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/heroes/about.jpg"
          alt="Praveen Groups corporate headquarters"
          fill
          sizes="100vw"
          quality={80}
          priority
          fetchPriority="high"
          className="object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7, 20, 38, 0.84) 0%, rgba(7, 20, 38, 0.54) 55%, rgba(7, 20, 38, 0.35) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left column: Instant SSR visible LCP headline, typing names, copy & CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#BAE6FD] drop-shadow-[0_2px_10px_rgba(7,20,38,0.85)] sm:text-base">
              Multi-Business Group &amp; Central Corporate Digital Technology Company
            </h1>

            <p className="mt-4 font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
              PRAVEEN GROUPS
            </p>

            {/* Typing effect displaying every group company name */}
            <div className="mt-3 flex min-h-[44px] items-center gap-2 font-heading text-xl font-semibold text-metallic-gold sm:text-3xl">
              <span className="sr-only">
                Operating Companies: {companyNames.join(", ")}
              </span>
              <span aria-hidden="true">
                {displayedText}
                {!reducedMotion && (
                  <span className="ml-0.5 inline-block h-[1em] w-[3px] animate-pulse bg-electric-blue align-middle" />
                )}
              </span>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-soft-white/90 sm:text-lg">
              Praveen Groups connects business capabilities with technology, digital solutions,
              product services and customer-focused operations across multiple industries.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/ecosystem" variant="primary" size="lg">
                Explore Our Business Divisions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/corporate-functions/digital-marketing" variant="gold" size="lg">
                Explore Digital &amp; Tech Services
              </Button>
              <Button href="/contact" variant="outlineLight" size="lg">
                Talk To Our Team
              </Button>
            </div>
          </div>

          {/* Right column: Idle-mounted 3D Revolving Group Companies Network */}
          <div className="lg:col-span-6">
            <HeroNetworkCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
