"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function HeroEarth() {
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let controller: AbortController | undefined;

    function syncMotion() {
      controller?.abort();
      if (motion.matches || !element) return;

      controller = new AbortController();
      const { signal } = controller;
      void import("./earthScene")
        .then(({ mountEarth }) => mountEarth(element, signal))
        .catch(() => {
          // The poster stays visible if the texture or WebGL fails to load.
        });
    }

    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      controller?.abort();
    };
  }, []);

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="earth-stage">
        <Image className="earth-poster" src="/earth/preview.webp" alt="" fill loading="eager" />
        <div className="hero-earth" ref={viewport} />
      </div>
    </div>
  );
}
