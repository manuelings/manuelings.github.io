"use client";

import { useEffect, useRef } from "react";

export default function HeroNetwork() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layer.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let effect: ReturnType<typeof import("vanta/dist/vanta.net.min.js").default> | undefined;
    let disposed = false;
    const observer = new ResizeObserver(() => effect?.resize());

    function stop() {
      observer.disconnect();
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

        const palette = getComputedStyle(element);
        const animation = net({
          el: element,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          mouseCoeffX: 0.18,
          mouseCoeffY: 0.30,
          minHeight: 0,
          minWidth: 0,
          scale: 1.5,
          scaleMobile: 1.5,
          color: new THREE.Color(palette.getPropertyValue("--accent").trim()).getHex(),
          backgroundColor: new THREE.Color(palette.getPropertyValue("--hero-background").trim()).getHex(),
          backgroundAlpha: 0,
          points: 14,
          spacing: 18,
          maxDistance: 22,
        });

        if (element.querySelector("canvas")) {
          effect = animation;
          // Keep the network spread across the hero on ultrawide displays.
          const { camera } = animation;
          animation.onResize = () => {
            if (camera.aspect <= 3) return;
            camera.aspect = 3;
            camera.updateProjectionMatrix();
          };
          animation.onResize();
          observer.observe(element);
        } else {
          element.style.removeProperty("background");
        }
      } catch {
        // The hero still has its CSS background when WebGL is unavailable.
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

  return <div className="hero-network" ref={layer} aria-hidden="true" />;
}
