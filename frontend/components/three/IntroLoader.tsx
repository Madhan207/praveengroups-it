"use client";

import React, { useEffect, useState } from "react";

import { BrandLogo } from "@/components/ui/BrandLogo";

export function IntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      const seen = window.sessionStorage.getItem("pg_intro_seen");
      if (seen) return;
      window.sessionStorage.setItem("pg_intro_seen", "1");
      setVisible(true);
      const timer = window.setTimeout(() => setVisible(false), 1200);
      return () => window.clearTimeout(timer);
    } catch {
      // sessionStorage unavailable; skip non-blocking badge
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Welcome to Praveen Groups of Companies"
      className="pointer-events-none fixed inset-x-0 top-24 z-40 flex justify-center px-4"
    >
      <div className="pointer-events-auto flex items-center gap-4 rounded-2xl border border-electric-blue/35 bg-deep-navy/90 px-5 py-3 text-white shadow-2xl backdrop-blur-md">
        <BrandLogo variant="light" compact />
        <div className="min-w-0">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-metallic-gold">
            Praveen Groups of Companies
          </p>
          <div className="mt-1.5 h-0.5 w-36 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-full origin-left animate-pulse bg-gradient-to-r from-royal-blue via-electric-blue to-metallic-gold" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="ml-2 text-[11px] font-semibold uppercase tracking-wider text-soft-white/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
