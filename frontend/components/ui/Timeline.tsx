"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import type { TimelineEvent } from "@/lib/types";

interface TimelineProps {
  events: TimelineEvent[];
  dark?: boolean;
  compact?: boolean;
}

export function Timeline({ events, dark = false, compact = false }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const carTop = useTransform(scrollYProgress, [0, 1], ["5%", "91%"]);
  const trailHeight = useTransform(scrollYProgress, [0, 1], ["5%", "91%"]);

  return (
    <div ref={containerRef} className="relative space-y-8 pl-14 sm:pl-16">
      {/* Realistic Asphalt Road Map Strip */}
      <div
        className={`absolute bottom-3 left-5 top-3 w-8 -translate-x-1/2 overflow-hidden rounded-full shadow-inner ${
          dark
            ? "border border-white/20 bg-slate-900"
            : "border border-slate-grey/30 bg-[#1B2434]"
        }`}
        aria-hidden="true"
      >
        {/* Road edge shoulders */}
        <div className="absolute inset-y-0 left-1 w-[1px] bg-white/15" />
        <div className="absolute inset-y-0 right-1 w-[1px] bg-white/15" />

        {/* Dashed center lane divider */}
        <div
          className="absolute inset-y-2 left-1/2 w-[2px] -translate-x-1/2"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(255,255,255,0.75) 0 8px, transparent 8px 18px)",
          }}
        />

        {/* Illuminated route progress behind the vehicle */}
        {!prefersReducedMotion && (
          <motion.div
            style={{ height: trailHeight }}
            className="absolute left-0 right-0 top-0 bg-gradient-to-b from-royal-blue/50 via-electric-blue/55 to-metallic-gold/40"
          />
        )}
      </div>

      {/* Realistic Top-Down Corporate Sedan Travelling Along the Road */}
      <motion.div
        style={{ top: prefersReducedMotion ? "85%" : carTop }}
        className="pointer-events-none absolute left-5 z-20 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <svg
          width="42"
          height="74"
          viewBox="0 0 42 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 6px 8px rgba(7, 20, 38, 0.55))" }}
        >
          <defs>
            <linearGradient id="carBodyGrad" x1="21" y1="4" x2="21" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E3A6D" />
              <stop offset="45%" stopColor="#0F254A" />
              <stop offset="100%" stopColor="#071426" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="12" y1="18" x2="30" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8CC2FF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#1D4ED8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0A1931" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="headlightCone" x1="21" y1="54" x2="21" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Warm LED Headlight Beams facing forward (down the journey) */}
          <path d="M10 53L2 74H18L15 53H10Z" fill="url(#headlightCone)" />
          <path d="M27 53L24 74H40L32 53H27Z" fill="url(#headlightCone)" />

          {/* Four dark rubber tires protruding slightly at wheel arches */}
          <rect x="6.5" y="13" width="3" height="9" rx="1.5" fill="#090D16" />
          <rect x="32.5" y="13" width="3" height="9" rx="1.5" fill="#090D16" />
          <rect x="6.5" y="39" width="3" height="9" rx="1.5" fill="#090D16" />
          <rect x="32.5" y="39" width="3" height="9" rx="1.5" fill="#090D16" />

          {/* Side wing mirrors */}
          <path d="M8.5 34L4.5 32.5V35.5L8.5 36.5V34Z" fill="#174EA6" />
          <path d="M33.5 34L37.5 32.5V35.5L33.5 36.5V34Z" fill="#174EA6" />

          {/* Sculpted main metallic chassis */}
          <rect
            x="8.5"
            y="6"
            width="25"
            height="49"
            rx="10"
            fill="url(#carBodyGrad)"
            stroke="#60A5FA"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />

          {/* Tail lights (red) at rear */}
          <rect x="10.5" y="6.8" width="6" height="2.2" rx="1" fill="#EF4444" />
          <rect x="25.5" y="6.8" width="6" height="2.2" rx="1" fill="#EF4444" />

          {/* Rear window */}
          <path d="M12.5 13C12.5 11.5 14 10.5 21 10.5C28 10.5 29.5 11.5 29.5 13L28 19H14L12.5 13Z" fill="url(#glassGrad)" />

          {/* Panoramic roof with subtle metallic reflection */}
          <rect x="12.5" y="19.5" width="17" height="14.5" rx="3" fill="#0B1F3A" stroke="#3478F6" strokeOpacity="0.4" strokeWidth="0.8" />
          <rect x="14" y="21" width="14" height="11" rx="2" fill="#0F294E" />

          {/* Front windshield */}
          <path d="M13 34.5H29L30.2 42.5C30.2 43.5 27 44.5 21 44.5C15 44.5 11.8 43.5 11.8 42.5L13 34.5Z" fill="url(#glassGrad)" />

          {/* Sculpted hood lines */}
          <path d="M14 45.5L15.5 52.5" stroke="#3478F6" strokeOpacity="0.45" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M28 45.5L26.5 52.5" stroke="#3478F6" strokeOpacity="0.45" strokeWidth="0.9" strokeLinecap="round" />

          {/* Front metallic grille & crisp LED headlights */}
          <rect x="16.5" y="53" width="9" height="1.5" rx="0.75" fill="#C9A45C" />
          <rect x="10.2" y="51.8" width="4.8" height="2.2" rx="1" fill="#FEF08A" />
          <rect x="27" y="51.8" width="4.8" height="2.2" rx="1" fill="#FEF08A" />
        </svg>
      </motion.div>

      {events.map((event) => (
        <div key={event.id} className="relative">
          {/* Highway Exit / Milestone Marker Node */}
          <span
            className={`absolute -left-9 top-6 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 shadow-sm sm:-left-11 ${
              event.is_future
                ? "border-metallic-gold bg-deep-navy"
                : "border-white bg-royal-blue"
            }`}
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </span>

          <div
            className={`rounded-2xl border p-6 transition-shadow hover:shadow-card-hover ${
              dark
                ? "border-white/15 bg-dark-blue/80 text-white"
                : "border-slate-grey/15 bg-white text-deep-navy shadow-card"
            }`}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                  event.is_future
                    ? "bg-metallic-gold/20 text-metallic-gold"
                    : dark
                      ? "bg-electric-blue/20 text-electric-blue"
                      : "bg-royal-blue/10 text-royal-blue"
                }`}
              >
                {event.year_label}
              </span>
              {event.subtitle && (
                <span className={`text-xs font-medium ${dark ? "text-soft-white/70" : "text-slate-grey"}`}>
                  {event.subtitle}
                </span>
              )}
            </div>
            <h3
              className={`mt-3 font-heading text-xl font-bold ${
                dark ? "text-white" : "text-deep-navy"
              }`}
            >
              {event.title}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed sm:text-base ${
                compact ? "line-clamp-2" : ""
              } ${dark ? "text-soft-white/80" : "text-slate-grey"}`}
            >
              {event.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
