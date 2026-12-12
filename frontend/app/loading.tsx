import React from "react";

export default function Loading() {
  return (
    <div
      className="flex min-h-[55vh] flex-col items-center justify-center bg-soft-white px-4 py-16"
      role="status"
      aria-label="Loading page content"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-royal-blue/25 border-t-royal-blue" />
      <p className="mt-4 text-sm font-medium text-slate-grey">Loading content...</p>
    </div>
  );
}
