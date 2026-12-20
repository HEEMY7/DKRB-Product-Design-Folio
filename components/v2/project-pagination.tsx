"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

export function ProjectPagination({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) ratios.set(entry.target.id, entry.intersectionRatio);
        let best: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }
        setVisible(bestRatio >= 0.35);
        if (best && bestRatio >= 0.35) setActive(best);
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav
      className="pagination"
      aria-label="Project sections"
      data-visible={visible}
      aria-hidden={!visible}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-label={`Go to ${item.label}`}
          aria-current={active === item.id ? "true" : undefined}
          tabIndex={visible ? 0 : -1}
          onClick={() => go(item.id)}
        >
          <span className="dot" />
        </button>
      ))}
    </nav>
  );
}
