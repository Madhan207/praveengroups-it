"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

import { HeroNetworkScene } from "./HeroNetworkScene";

function StaticNetworkFallback() {
  return (
    <div
      className="pointer-events-none flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 420"
        className="h-full max-h-[380px] w-full max-w-[380px] opacity-90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="210" cy="210" r="155" stroke="#3478F6" strokeOpacity="0.45" strokeDasharray="6 6" />
        <circle cx="210" cy="210" r="110" stroke="#C9A45C" strokeOpacity="0.5" />
        <line x1="210" y1="210" x2="210" y2="55" stroke="#C9A45C" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="68" y2="160" stroke="#3478F6" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="352" y2="160" stroke="#3478F6" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="112" y2="330" stroke="#C9A45C" strokeWidth="1.5" />
        <line x1="210" y1="210" x2="308" y2="330" stroke="#3478F6" strokeWidth="1.5" />
        <circle cx="210" cy="210" r="40" fill="#0B1F3A" stroke="#C9A45C" strokeWidth="2.5" />
        <circle cx="210" cy="55" r="24" fill="#071426" stroke="#3478F6" strokeWidth="2" />
        <circle cx="68" cy="160" r="24" fill="#071426" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="352" cy="160" r="24" fill="#071426" stroke="#C9A45C" strokeWidth="2" />
        <circle cx="112" cy="330" r="24" fill="#071426" stroke="#E5C178" strokeWidth="2" />
        <circle cx="308" cy="330" r="24" fill="#071426" stroke="#38BDF8" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function HeroNetworkCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);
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
    window.addEventListener("resize", onResize);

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

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
      observer.disconnect();
    };
  }, []);

  const shouldRender3D = webglReady && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className="relative h-[390px] w-full sm:h-[460px] lg:h-[530px]"
      aria-hidden="true"
    >
      {shouldRender3D ? (
        <Canvas
          camera={{ position: [0, 0.2, 4.95], fov: 46 }}
          dpr={[1, 1.5]}
          frameloop={isVisible && tabVisible ? "always" : "never"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <HeroNetworkScene isMobile={isMobile} />
        </Canvas>
      ) : (
        <StaticNetworkFallback />
      )}
    </div>
  );
}
