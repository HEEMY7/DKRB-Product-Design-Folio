"use client";

import { useEffect } from "react";
import { RETURN_KEY } from "./study-link";

const SNAP_QUERY =
  "(min-width: 1024px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)";

export function HomeScroller() {
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia(SNAP_QUERY);

    const evaluate = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-snap-section]"),
      );
      const fits = sections.every((s) => s.offsetHeight <= window.innerHeight + 1);
      root.dataset.snap = mq.matches && fits ? "enabled" : "relaxed";
    };

    evaluate();
    const ro = new ResizeObserver(evaluate);
    document.querySelectorAll("[data-snap-section]").forEach((s) => ro.observe(s));
    window.addEventListener("resize", evaluate);
    mq.addEventListener("change", evaluate);

    let returnId: string | null = null;
    try {
      returnId = sessionStorage.getItem(RETURN_KEY);
      sessionStorage.removeItem(RETURN_KEY);
    } catch {}
    if (returnId) {
      const link = document.querySelector<HTMLElement>(`[data-study-link="${CSS.escape(returnId)}"]`);
      const section = link?.closest<HTMLElement>("section");
      if (link && section) {
        const restore = () => {
          section.scrollIntoView({ behavior: "instant", block: "start" });
          link.focus({ preventScroll: true });
        };
        restore();
        requestAnimationFrame(restore);
      }
    }

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", evaluate);
      mq.removeEventListener("change", evaluate);
      delete root.dataset.snap;
    };
  }, []);

  return null;
}
