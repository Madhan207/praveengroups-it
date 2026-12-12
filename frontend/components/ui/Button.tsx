import React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | false | null)[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "outlineLight" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  href?: string;
  external?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-royal-blue text-white hover:bg-electric-blue active:bg-dark-blue shadow-sm focus-visible:ring-electric-blue",
  secondary:
    "bg-deep-navy text-white hover:bg-dark-blue active:bg-deep-navy focus-visible:ring-royal-blue",
  gold: "bg-metallic-gold text-deep-navy font-semibold hover:brightness-105 active:brightness-95 focus-visible:ring-metallic-gold",
  outline:
    "border border-deep-navy/20 bg-white text-deep-navy hover:border-royal-blue hover:text-royal-blue active:bg-soft-white focus-visible:ring-royal-blue",
  outlineLight:
    "border border-white/30 bg-white/5 text-white hover:bg-white/15 active:bg-white/20 focus-visible:ring-white",
  ghost:
    "text-deep-navy hover:bg-soft-white active:bg-slate-grey/10 focus-visible:ring-royal-blue",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-[48px] px-7 py-3 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-55",
    "active:scale-[0.99]",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props["aria-label"]}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={props["aria-label"]} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
