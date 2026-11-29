"use client";

import { useEffect, useState } from "react";

const titles = ["Telecommunications Engineer", "Cybersecurity Analyst"] as const;
const titleHoldMs = 2200;
const eraseMs = 42;
const pauseBetweenTitlesMs = 240;
const typeMs = 65;

export default function HeroTitles() {
  const [visibleTitle, setVisibleTitle] = useState<string>(titles[0]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let titleIndex = 0;
    let visibleLength = titles[0].length;
    let erasing = true;
    let timer: number | undefined;

    function advance() {
      const title = titles[titleIndex];
      visibleLength += erasing ? -1 : 1;
      setVisibleTitle(title.slice(0, visibleLength));

      let delay = erasing ? eraseMs : typeMs;
      if (visibleLength === 0) {
        titleIndex = (titleIndex + 1) % titles.length;
        erasing = false;
        delay = pauseBetweenTitlesMs;
      } else if (visibleLength === title.length) {
        erasing = true;
        delay = titleHoldMs;
      }

      timer = window.setTimeout(advance, delay);
    }

    function syncMotionPreference() {
      window.clearTimeout(timer);
      if (!motion.matches) timer = window.setTimeout(advance, titleHoldMs);
    }

    syncMotionPreference();
    motion.addEventListener("change", syncMotionPreference);

    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", syncMotionPreference);
    };
  }, []);

  return (
    <p className="specialty">
      <span className="motion-safe:sr-only">{titles.join(" · ")}</span>
      <span className="title-typewriter grid motion-reduce:hidden" aria-hidden="true">
        {titles.map(title => <span className="invisible" key={title}>{title}</span>)}
        <span className="typed-title">{visibleTitle}</span>
      </span>
    </p>
  );
}
