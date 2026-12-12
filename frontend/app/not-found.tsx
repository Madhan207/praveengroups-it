import React from "react";

import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-soft-white px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-blue">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-deep-navy">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-slate-grey">
          The page you requested could not be found on Praveen Groups of Companies.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Return Home
          </Button>
          <Button href="/ecosystem" variant="outline">
            Explore Ecosystem
          </Button>
        </div>
      </div>
    </section>
  );
}
