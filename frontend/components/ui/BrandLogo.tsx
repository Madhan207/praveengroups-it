import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-white" : "text-deep-navy";
  const subColor = variant === "light" ? "text-soft-white/75" : "text-slate-grey";

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap select-none">
      <span
        className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
          variant === "light"
            ? "bg-white/95 p-1 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <Image
          src="/images/logos/pg-group.png"
          alt="Praveen Groups logo"
          width={44}
          height={44}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className={`font-heading text-sm font-bold tracking-tight sm:text-base ${titleColor}`}>
            PRAVEEN GROUPS
          </span>
          <span className={`text-[10px] font-medium uppercase tracking-[0.16em] ${subColor}`}>
            Of Companies
          </span>
        </span>
      )}
    </span>
  );
}
