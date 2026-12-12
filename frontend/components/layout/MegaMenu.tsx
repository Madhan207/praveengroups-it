"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface MegaMenuItem {
  label: string;
  href: string;
  description?: string;
  imageSrc?: string;
}

interface MegaMenuProps {
  title: string;
  subtitle: string;
  previewImage?: string;
  items: MegaMenuItem[];
  footerLink?: { label: string; href: string };
  onNavigate: () => void;
}

export function MegaMenu({
  title,
  subtitle,
  previewImage,
  items,
  footerLink,
  onNavigate,
}: MegaMenuProps) {
  return (
    <div
      className="absolute left-0 right-0 top-full z-50 border-b border-t border-slate-grey/15 bg-white shadow-2xl"
      role="region"
      aria-label={`${title} submenu`}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            {previewImage && (
              <div className="relative mb-4 h-32 w-full overflow-hidden rounded-xl border border-slate-grey/15">
                <Image
                  src={previewImage}
                  alt={title}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/25 to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-3 left-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-metallic-gold">
                  {title}
                </p>
              </div>
            )}
            {!previewImage && (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-blue">
                {title}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-slate-grey">{subtitle}</p>
          </div>
          {footerLink && (
            <Link
              href={footerLink.href}
              onClick={onNavigate}
              className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-royal-blue hover:text-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
            >
              {footerLink.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {items.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              onClick={onNavigate}
              className="group flex items-start gap-3.5 rounded-xl border border-slate-grey/15 bg-soft-white p-3.5 transition-all hover:border-royal-blue/40 hover:bg-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue"
            >
              {item.imageSrc && (
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-grey/15">
                  <Image
                    src={item.imageSrc}
                    alt={item.label}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold text-deep-navy group-hover:text-royal-blue">
                  {item.label}
                </p>
                {item.description && (
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-grey">
                    {item.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
