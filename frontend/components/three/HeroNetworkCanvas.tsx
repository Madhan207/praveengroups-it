"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

import { HeroNetworkScene } from "./HeroNetworkScene";
import { StaticNetworkFallback } from "./StaticNetworkFallback";

export function HeroNetworkCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [idleReady, setIdleReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setWebglReady(Boolean(gl));
    } catch {
      setWebglReady(false);
    }

    const onVisChange = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisChange);

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    let idleId: number | undefined;
    let fallbackTimer: number | undefined;
    const markReady = () => setIdleReady(true);

    const winWithIdle = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof winWithIdle.requestIdleCallback === "function") {
      idleId = winWithIdle.requestIdleCallback(markReady, { timeout: 650 });
    } else {
      fallbackTimer = window.setTimeout(markReady, 350);
    }

    window.addEventListener("pointerdown", markReady, { once: true, passive: true });

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
      window.removeEventListener("pointerdown", markReady);
      observer.disconnect();
      if (idleId !== undefined && typeof winWithIdle.cancelIdleCallback === "function") {
        winWithIdle.cancelIdleCallback(idleId);
      }
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, []);

  const shouldRender3D = webglReady && idleReady && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative h-[390px] w-full sm:h-[460px] lg:h-[530px]"
      aria-hidden="true"
    >
      {shouldRender3D ? (
        <Canvas
          camera={{ position: [0, 0.2, 4.95], fov: 46 }}
          dpr={isMobile ? [1, 1.2] : [1, 1.5]}
          frameloop={isVisible && tabVisible ? "always" : "never"}
          gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
        >
          <HeroNetworkScene isMobile={isMobile} />
        </Canvas>
      ) : (
        <StaticNetworkFallback />
      )}
    </div>
  );
}
