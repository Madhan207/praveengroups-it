import React from "react";
import { clsx } from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  dark = false,
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  const centered = align === "center";

  return (
    <div className={clsx("max-w-3xl", centered && "mx-auto text-center")}>
      <Tag
        className={clsx(
          "font-heading text-3xl font-bold tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-deep-navy"
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p
          className={clsx(
            "mt-4 text-base leading-relaxed sm:text-lg",
            dark ? "text-soft-white/80" : "text-slate-grey"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
