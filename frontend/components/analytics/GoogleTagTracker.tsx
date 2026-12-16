"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

interface GoogleTagTrackerProps {
  tagId: string;
}

export function GoogleTagTracker({ tagId }: GoogleTagTrackerProps) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("config", tagId, {
        page_path: pathname,
      });
    }
  }, [pathname, tagId]);

  return null;
}
