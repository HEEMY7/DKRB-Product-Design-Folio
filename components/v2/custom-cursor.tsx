"use client";

import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "link" | "view";

const QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 1024px)";

export function CustomCursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>("default");

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const el = wrap.current;
    if (!el) return;
    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let raf = 0;
    let active = false;

    const render = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const hide = () => {
      el.dataset.visible = "false";
      delete root.dataset.cursor;
      setState("default");
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mq.matches) {
        if (root.dataset.cursor) hide();
        return;
      }
      x = e.clientX;
      y = e.clientY;
      if (el.dataset.visible !== "true") {
        render();
        el.dataset.visible = "true";
        root.dataset.cursor = "custom";
      }
      if (!raf) raf = requestAnimationFrame(render);
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as Element | null;
      if (!target?.closest) return;
      if (target.closest('[data-cursor="view"]')) setState("view");
      else if (target.closest("a, button, [role='button'], summary, label"))
        setState("link");
      else setState("default");
    };
    const onMqChange = () => {
      if (!mq.matches) hide();
    };

    try {
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerover", over, { passive: true });
      root.addEventListener("pointerleave", hide);
      window.addEventListener("blur", hide);
      mq.addEventListener("change", onMqChange);
      active = true;
    } catch {
      hide();
    }

    return () => {
      if (!active) return;
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      mq.removeEventListener("change", onMqChange);
      if (raf) cancelAnimationFrame(raf);
      delete root.dataset.cursor;
    };
  }, []);

  return (
    <div ref={wrap} className="custom-cursor" aria-hidden="true" data-visible="false">
      <div className="custom-cursor__dot label" data-state={state}>
        {state === "view" ? "View" : null}
      </div>
    </div>
  );
}
