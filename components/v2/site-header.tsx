"use client";

import { useEffect, useState } from "react";

export function SiteHeader({ canvas }: { canvas: "paper" | "study" }) {
  const [open, setOpen] = useState(false);
  const base = canvas === "paper" ? "" : "/";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header grid16" data-canvas={canvas}>
      <a className="name label" href={`${base}#top`} onClick={close}>
        DOMINIC KIRBY
      </a>
      <nav className="primary-nav" aria-label="Primary">
        <a className="nav-link label" href={`${base}#work`}>
          Work
        </a>
        <a className="nav-link label" href={`${base}#about`}>
          ABOUT
        </a>
      </nav>
      <div className="header-actions contents">
        <button
          type="button"
          className="menu-toggle label"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <a className="contact-link nav-link label" href={`${base}#contact`} onClick={close}>
          Contact
        </a>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Mobile"
        data-open={open}
        hidden={!open}
      >
        <a className="label" href={`${base}#work`} onClick={close}>
          Work
        </a>
        <a className="label" href={`${base}#about`} onClick={close}>
          About
        </a>
      </nav>
    </header>
  );
}
