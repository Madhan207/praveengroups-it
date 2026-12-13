import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  dark?: boolean;
}

export function Card({
  children,
  className,
  interactive = false,
  dark = false,
  ...props
}: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "rounded-2xl border p-6 transition-all duration-200",
          dark
            ? "border-white/10 bg-dark-blue/80 text-white shadow-glass"
            : "border-slate-grey/15 bg-white text-deep-navy shadow-card",
          interactive &&
            (dark
              ? "hover:-translate-y-1 hover:border-electric-blue/50"
              : "hover:-translate-y-1 hover:border-royal-blue/35 hover:shadow-card-hover"),
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
}
