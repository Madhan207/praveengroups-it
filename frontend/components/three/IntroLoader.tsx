"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { BrandLogo } from "@/components/ui/BrandLogo";

export function IntroLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      const seen = window.sessionStorage.getItem("pg_intro_seen");
      if (seen) return;
      window.sessionStorage.setItem("pg_intro_seen", "1");
      setVisible(true);
      const timer = window.setTimeout(() => setVisible(false), 1650);
      return () => window.clearTimeout(timer);
    } catch {
      // sessionStorage unavailable; skip loader
    }
  }, [prefersReducedMotion]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Praveen Groups corporate website"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-deep-navy text-white"
    >
      {/* Subtle radial depth backdrop — non-blocking */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(52, 120, 246, 0.28), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative flex flex-col items-center text-center"
      >
        <div className="scale-125">
          <BrandLogo variant="light" />
        </div>
        <div className="mt-8 h-0.5 w-44 overflow-hidden rounded-full bg-white/15">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.35, ease: "easeInOut" }}
            className="h-full w-full bg-gradient-to-r from-royal-blue via-electric-blue to-metallic-gold"
          />
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-soft-white/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
        >
          Enter Site
        </button>
      </motion.div>
    </div>
  );
}
