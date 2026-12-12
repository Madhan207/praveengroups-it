import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Cpu,
  HeartHandshake,
  ShoppingBag,
  Truck,
  Wrench,
} from "lucide-react";

import type { Division } from "@/lib/types";

interface DivisionCardProps {
  division: Division;
  index?: number;
}

const iconMap: Record<Division["accent_style"], React.ComponentType<{ className?: string }>> = {
  corporate: Cpu,
  ecommerce: ShoppingBag,
  service: Wrench,
  trust: HeartHandshake,
  transport: Truck,
};

const divisionImageMap: Record<string, string> = {
  "holding-corporate-it": "/images/divisions/holding-corporate-it.jpg",
  "e-commerce": "/images/divisions/e-commerce.jpg",
  service: "/images/divisions/service.jpg",
  trust: "/images/divisions/trust.jpg",
  "travels-transport": "/images/divisions/travels-transport.jpg",
};

const accentBorderMap: Record<Division["accent_style"], string> = {
  corporate: "hover:border-electric-blue/60",
  ecommerce: "hover:border-royal-blue/60",
  service: "hover:border-electric-blue/60",
  trust: "hover:border-metallic-gold/70",
  transport: "hover:border-royal-blue/60",
};

export function DivisionCard({ division }: DivisionCardProps) {
  const Icon = iconMap[division.accent_style] ?? Building2;
  const isTrust = division.accent_style === "trust";
  const imageSrc = division.hero_image || divisionImageMap[division.slug];

  return (
    <Link
      href={`/ecosystem/${division.slug}`}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue ${
        isTrust
          ? "border-metallic-gold/35 bg-gradient-to-br from-dark-blue to-deep-navy text-white shadow-glass"
          : "border-white/15 bg-dark-blue/85 text-white shadow-glass"
      } hover:-translate-y-1.5 ${accentBorderMap[division.accent_style]}`}
    >
      <div>
        {imageSrc && (
          <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
            <Image
              src={imageSrc}
              alt={`${division.name} visual`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3">
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-md ${
                  isTrust
                    ? "border-metallic-gold/50 bg-deep-navy/80 text-metallic-gold"
                    : "border-electric-blue/45 bg-deep-navy/80 text-electric-blue"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="rounded-full border border-white/20 bg-deep-navy/80 px-3 py-1 text-xs font-semibold text-soft-white backdrop-blur-md">
                Pillar 0{division.pillar_number}
              </span>
            </div>
          </div>
        )}

        <div className="p-6">
          {!imageSrc && (
            <div className="mb-5 flex items-center justify-between gap-3">
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${
                  isTrust
                    ? "border-metallic-gold/40 bg-metallic-gold/15 text-metallic-gold"
                    : "border-electric-blue/35 bg-electric-blue/15 text-electric-blue"
                }`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-soft-white/80">
                Pillar 0{division.pillar_number}
              </span>
            </div>
          )}

          <h3 className="font-heading text-xl font-bold text-white transition-colors group-hover:text-electric-blue">
            {division.name}
          </h3>

          {division.tagline && (
            <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-metallic-gold">
              {division.tagline}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-soft-white/80">
            {division.short_description}
          </p>
        </div>
      </div>

      <div className="mx-6 mb-6 border-t border-white/10 pt-4">
        <div className="flex items-center justify-between gap-2 text-sm font-medium text-soft-white">
          <span>
            {division.businesses.length}{" "}
            {division.businesses.length === 1 ? "Operating Entity" : "Operating Entities"}
          </span>
          <span className="inline-flex items-center gap-1 text-electric-blue transition-transform group-hover:translate-x-0.5">
            Explore
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
