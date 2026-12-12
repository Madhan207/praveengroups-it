"use client";

import React from "react";

import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-soft-white px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-blue">
          Temporary Issue
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-deep-navy">
          Something Went Wrong
        </h1>
        <p className="mt-3 text-base text-slate-grey">
          We encountered an unexpected error loading this page. Please try again or return
          to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset} variant="primary">
            Try Again
          </Button>
          <Button href="/" variant="outline">
            Return Home
          </Button>
        </div>
      </div>
    </section>
  );
}
