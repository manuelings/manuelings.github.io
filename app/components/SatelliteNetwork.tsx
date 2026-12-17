"use client";

import { useEffect, useRef } from "react";

export default function SatelliteNetwork() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layer.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let effect: { destroy: () => void } | undefined;
    let disposed = false;

    function stop() {
      effect?.destroy();
      effect = undefined;
    }

    async function syncMotion() {
      if (motion.matches) {
        stop();
        return;
      }

      try {
        const [THREE, { default: net }] = await Promise.all([
          import("three"),
          import("vanta/dist/vanta.net.min.js"),
        ]);
        if (disposed || motion.matches || effect || !element) return;

        const animation = net({
          el: element,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 0,
          minWidth: 0,
          scale: 1.5,
          scaleMobile: 1.5,
          color: 0xa2ccfa,
          backgroundColor: 0x0a111e,
          backgroundAlpha: 0,
          points: 10,
          maxDistance: 25,
        });

        if (element.querySelector("canvas")) {
          effect = animation;
        } else {
          element.style.removeProperty("background");
        }
      } catch {
        // The original photo is still visible when the animation cannot start.
        element?.replaceChildren();
      }
    }

    void syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      disposed = true;
      motion.removeEventListener("change", syncMotion);
      stop();
    };
  }, []);

  return (
    <div className="satellite-network-frame" aria-hidden="true">
      <div className="satellite-network" ref={layer} />
    </div>
  );
}
