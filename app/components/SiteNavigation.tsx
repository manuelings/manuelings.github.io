"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import ResumeLink from "./ResumeLink";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

type Section = (typeof sections)[number]["id"];
type ProjectRoute = "catalog" | "case-study" | null;

function NavLinks({ current, projectRoute, onSelect }: {
  current: Section | null;
  projectRoute: ProjectRoute;
  onSelect?: () => void;
}) {
  return (
    <ul className="nav-links" role="list">
      {sections.map(({ id, label }) => {
        const pointsToCatalog = id === "projects" && projectRoute !== null;
        const active = pointsToCatalog
          ? projectRoute === "catalog" ? "page" : "true"
          : current === id ? "location" : undefined;

        return (
          <li key={id}>
            <a href={pointsToCatalog ? "/projects/" : `/#${id}`} aria-current={active} onClick={onSelect}>{label}</a>
          </li>
        );
      })}
      <li className="nav-download"><ResumeLink className="nav-resume" /></li>
    </ul>
  );
}

export default function SiteNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const projectRoute = pathname === "/projects/" || pathname === "/projects"
    ? "catalog"
    : pathname.startsWith("/projects/") ? "case-study" : null;
  const [current, setCurrent] = useState<Section | null>(null);
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const menuToggle = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;

    function updateCurrent() {
      frame = 0;
      const line = (document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0) + 36;
      let active: Section | null = null;

      for (const { id } of sections) {
        const target = document.getElementById(id);
        if (target && target.getBoundingClientRect().top <= line) active = id;
      }

      const contact = document.getElementById("contact");
      if (contact && window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        // Nearby anchors can share the same final scroll position on tall screens.
        // Respect the anchor that received focus when someone selected a link.
        const focused = document.activeElement;
        const selected = sections.find(({ id }) => id === focused?.id);
        active = selected && focused && focused.getBoundingClientRect().bottom > line ? selected.id : "contact";
      }

      setCurrent(active);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateCurrent);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [isHome]);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && mobileMenu.current?.open) {
        mobileMenu.current.open = false;
        menuToggle.current?.focus();
      }
    }

    function closeOnOutsideClick(event: PointerEvent) {
      const menu = mobileMenu.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }

    const desktop = window.matchMedia("(width > 960px)");
    function closeOnDesktop() {
      if (desktop.matches && mobileMenu.current?.open) mobileMenu.current.open = false;
    }

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsideClick);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsideClick);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation"><NavLinks current={isHome ? current : null} projectRoute={projectRoute} /></nav>
      <details className="mobile-nav" ref={mobileMenu}>
        <summary ref={menuToggle}>
          Menu <span className="menu-open"><Icon name="menu" /></span><span className="menu-close"><Icon name="close" /></span>
        </summary>
        <nav className="mobile-panel" aria-label="Main navigation">
          <NavLinks current={isHome ? current : null} projectRoute={projectRoute} onSelect={() => { if (mobileMenu.current) mobileMenu.current.open = false; }} />
        </nav>
      </details>
    </>
  );
}
